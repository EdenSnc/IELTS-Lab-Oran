"""Local-only browser acceptance checks for the IELTSLab redesign."""
from datetime import date, timedelta
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

ORIGIN = os.environ.get("IELTSLAB_PREVIEW_ORIGIN", "http://127.0.0.1:3475")
HOST = urlparse(ORIGIN).netloc
assert urlparse(ORIGIN).hostname in ("127.0.0.1", "localhost")
BROWSER = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
DEMO_SCAN = "53a599da-1e2f-4f44-a83b-f3722d5c96e1"

def open_only_local(host, route):
    if urlparse(route.request.url).netloc == host:
        route.continue_()
    else:
        route.abort()

def inspect_home(browser):
    for locale in ("en", "fr", "ar"):
        for width, height in ((1440, 900), (1024, 768), (820, 1180), (768, 1024), (390, 844), (320, 720)):
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            page.route("**/*", lambda route: open_only_local(HOST, route))
            response = page.goto(f"{ORIGIN}/{locale}", wait_until="domcontentloaded", timeout=90000)
            assert response.status == 200
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), (locale, width, "overflow")
            family = page.locator("#hero h1").evaluate("(node) => getComputedStyle(node).fontFamily")
            assert ("Cairo" if locale == "ar" else "Inter") in family, family
            assert page.locator("html").get_attribute("dir") == ("rtl" if locale == "ar" else "ltr")
            action = page.locator("#hero a[href='#class-options']")
            height_limit = action.bounding_box()
            assert height_limit["y"] + height_limit["height"] <= height, (locale, width, height_limit)
            assert height_limit["height"] >= 44
            assert page.locator("#facility bdi").inner_text() == "PCGP+XF"
            assert page.locator("#facility bdi").get_attribute("dir") == "ltr"
            assert page.locator("#hero .home-practice-body").get_attribute("dir") == "ltr"
            if width == 320:
                for control in page.locator(".home-header button:visible, .home-languages a").all():
                    box = control.bounding_box()
                    assert box and box["height"] >= 44 and box["width"] >= 44
                    assert box["x"] >= -1 and box["x"] + box["width"] <= width + 1
            if width == 390:
                page.keyboard.press("Tab")
                expect(page.locator("a[href='#main-content']").first).to_be_focused()
                page.get_by_role("radio", name="FALSE", exact=True).check()
                expect(page.get_by_text("Correct. Weekend hours stayed the same.")).to_be_visible()
                action.click()
                expect(page).to_have_url(f"{ORIGIN}/{locale}#class-options")
                expect(page.locator("#class-options")).to_be_focused()
                assert urlparse(page.locator("#private-lessons a").get_attribute("href")).hostname == "wa.me"
                assert page.locator("#intake a[href='#private-lessons']").count() == 1
            page.close()
        print(f"{locale}: six widths, first-screen action, no overflow, direction and keyboard check", flush=True)

def inspect_application(browser):
    for status in ("none", "available", "error", "loading"):
        page = browser.new_page(viewport={"width": 390, "height": 844})
        page.route("**/*", lambda route: open_only_local(HOST, route))
        pending_routes = []
        def timetable(route):
            if status == "loading":
                pending_routes.append(route)
                return
            blocks = [{"id": "44fbdf15-3ed5-4084-9aff-12db3845ce92", "days": ["tuesday"], "startMinutes": 540, "endMinutes": 660}] if status == "available" else []
            route.fulfill(status=500 if status == "error" else 200, json={"blocks": blocks})
        page.route("**/api/cohort/time-blocks", timetable)
        page.route("**/r/local-acceptance", lambda route: route.fulfill(status=307, headers={
            "Location": f"/fr?utm_source=ieltslab&utm_medium=poster&utm_content=fixture&il_scan={DEMO_SCAN}#intake"
        }))
        page.goto(f"{ORIGIN}/r/local-acceptance", wait_until="domcontentloaded", timeout=90000)
        expect(page).to_have_url(f"{ORIGIN}/fr?utm_source=ieltslab&utm_medium=poster&utm_content=fixture&il_scan={DEMO_SCAN}#intake")
        status_copy = {
            "loading": "Recherche des créneaux…", "available": "09:00–11:00",
            "error": "Impossible de charger les créneaux", "none": "Les horaires du prochain groupe sont à venir",
        }
        expect(page.locator("#class-options [role=status]")).to_contain_text(status_copy[status])
        page.locator("#intake form button").first.click()
        expect(page.locator("input[name=fullName]")).to_be_visible()
        if status == "loading":
            expect(page.locator("#intake").get_by_text("Chargement des horaires…")).to_be_visible()
        elif status == "available":
            expect(page.locator("#intake").get_by_text("09:00–11:00")).to_be_visible()
        elif status == "error":
            expect(page.locator("#intake").get_by_text("Impossible de charger les horaires.")).to_be_visible()
        else:
            expect(page.locator("#intake").get_by_text("Les horaires seront annoncés.", exact=False)).to_be_visible()
        storage = page.evaluate("JSON.stringify({...sessionStorage, ...localStorage})")
        assert DEMO_SCAN in storage
        for route in pending_routes:
            route.abort()
        page.close()
        print(f"French synthetic poster entry: {status}, intake anchor and retained attribution", flush=True)

def inspect_application_submission(browser):
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.route("**/*", lambda route: open_only_local(HOST, route))
    time_block = "44fbdf15-3ed5-4084-9aff-12db3845ce92"
    page.route("**/api/cohort/time-blocks", lambda route: route.fulfill(json={"blocks": [
        {"id": time_block, "days": ["tuesday"], "startMinutes": 540, "endMinutes": 660}
    ]}))
    captured = []
    def accept_fixture(route):
        captured.append(route.request.post_data_json)
        route.fulfill(status=201, json={"success": True})
    page.route("**/api/leads", accept_fixture)
    page.goto(f"{ORIGIN}/fr?utm_source=ieltslab&utm_medium=poster&utm_content=fixture&il_scan={DEMO_SCAN}#intake")
    form = page.locator("#intake form")
    form.get_by_role("button", name="Commencer").click()
    form.locator("[name=timeBlockId]").check()
    form.locator("[name=fullName]").fill("Profil synthétique")
    form.locator("[name=phone]").fill("0555000000")
    form.locator("[name=email]").fill("synthetic@example.invalid")

    def first_choice(name):
        form.locator(f"select[name={name}]").select_option(index=1)
    def next_step():
        form.get_by_role("button", name="Suivant").click()

    first_choice("discoverySource")
    next_step()
    form.locator("[name=bookedExam][value=no]").evaluate("(node) => node.click()")
    form.locator("[name=targetExamDate]").fill((date.today() + timedelta(days=60)).isoformat())
    next_step()
    first_choice("purpose")
    if form.locator("[name=universityAdmission]").count():
        first_choice("universityAdmission")
    form.locator("[name=targetCountry]").fill("France")
    first_choice("targetBand")
    next_step()
    form.locator("[name=takenIelts]").select_option("no")
    form.locator("[name=challengingModules]").first.evaluate("(node) => node.click()")
    first_choice("englishLevel")
    form.locator("[name=urgencyAndObstacles]").fill("Cette candidature locale vérifie uniquement le parcours.")
    next_step()
    form.locator("[name=commitmentAccepted]").check()
    form.locator("button").last.click()
    expect(form).to_have_count(0)
    assert len(captured) == 1
    assert captured[0]["scanId"] == DEMO_SCAN
    assert captured[0]["application"]["timeBlockId"] == time_block
    print("Synthetic French application: five steps, selected time, preserved scan in submission and stored-receipt UI", flush=True)
    page.close()

def inspect_sample(browser):
    page = browser.new_page()
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.goto(f"{ORIGIN}/en")
    page.locator("#hero a[href='/sample?locale=en']").click()
    expect(page.get_by_role("heading", name="Reading", exact=True)).to_be_visible(timeout=90000)
    assert page.get_by_text("Speaking appointments").count() == 0
    page.get_by_role("button", name="Test information.", exact=False).click()
    page.locator(".test-information-panel button").first.click()
    page.get_by_role("button", name="Start Reading").click()
    expect(page.get_by_text("A trial of longer library hours")).to_be_visible()
    expect(page.get_by_role("alertdialog")).to_have_count(0)
    page.get_by_text("TRUE", exact=True).first.click()
    page.get_by_role("button", name="Finish test", exact=True).click()
    confirm = page.get_by_role("button", name="Finish", exact=True)
    if confirm.count() and confirm.first.is_visible():
        confirm.first.click()
    expect(page.get_by_role("heading", name="Your Reading sample results")).to_be_visible(timeout=15000)
    expect(page.locator("main")).to_contain_text("1 / 5")
    page.get_by_role("link", name="See class options").click()
    expect(page).to_have_url(f"{ORIGIN}/en#class-options")
    page.close()
    print("Free Reading sample: homepage entry, question selection, finish and score 1 / 5", flush=True)

def inspect_mock_landing(browser):
    page = browser.new_page()
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.goto(f"{ORIGIN}/en/mock-test", timeout=90000)
    expect(page.get_by_role("heading", name="Free Academic mock preview")).to_be_visible()
    expect(page.get_by_role("status")).to_contain_text("temporarily unavailable")
    assert "3,900" not in page.locator("main").inner_text()
    assert "checkout" not in page.locator("main").inner_text().lower()
    page.close()
    print("Mock landing: free description and truthful unavailable state without local approved content", flush=True)

def inspect_mock_feedback(browser):
    preview_id = "e75131ab-c502-4be4-9301-960908cf491b"
    response_id = "f14fe7f7-13ab-4fe0-80e0-728a0f1e9321"
    response_fixture = {"responseId": response_id, "questionNumber": 1, "skill": "WRITING", "answer": "", "markedForReview": False, "version": 0}
    test = {
        "id": "synthetic-browser-fixture", "title": "Local Writing fixture", "variant": "ACADEMIC", "version": 1,
        "sections": [{
            "id": "writing-fixture", "skill": "WRITING", "displayOrder": 1, "timeLimitSeconds": 62,
            "parts": [{
                "id": "task-one", "slot": "WRITING_TASK_1", "title": "Task 1", "instructionsHtml": "<p>Use the synthetic prompt.</p>",
                "recommendedTimeSeconds": 120, "stimuli": [{
                    "id": "local-prompt", "type": "WRITING_PROMPT", "displayOrder": 1, "title": "Synthetic prompt",
                    "bodyHtml": "<p>Describe a local library.</p>", "plainText": "Describe a local library.", "assetUrl": None
                }], "questionGroups": []
            }]
        }]
    }
    report_calls = []
    saved_answers = []
    reports = []
    feedback_mode = {"status": 500}
    result = {"state": "COMPLETED", "scores": [{"skill": "READING", "rawScore": 2, "maximumRawScore": 3, "band": None}],
              "writingStatus": "UNAVAILABLE", "isPreview": True}
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.route(f"**/api/attempts/{preview_id}/results", lambda route: route.fulfill(status=409, json={}))
    page.route(f"**/api/attempts/{preview_id}/execution", lambda route: route.fulfill(json={"leaseToken": "synthetic-fixture"}))
    page.route(f"**/api/attempts/{preview_id}", lambda route: route.fulfill(json={
        "attempt": {"id": preview_id, "expiresAt": None, "isPreview": True},
        "test": test, "responses": [response_fixture]
    }))
    def save_answer(route):
        saved_answers.append(route.request.post_data_json)
        route.fulfill(json={"version": len(saved_answers)})
    page.route(f"**/api/attempts/{preview_id}/responses/{response_id}", save_answer)
    page.route(f"**/api/attempts/{preview_id}/submit", lambda route: route.fulfill(json=result))
    def store_feedback(route):
        report_calls.append(route.request.post_data_json)
        status = feedback_mode["status"]
        if status == 201:
            reports.append(route.request.post_data_json)
        route.fulfill(status=status, json={"stored": status == 201})
    page.route(f"**/api/attempts/{preview_id}/feedback", store_feedback)
    page.goto(f"{ORIGIN}/sim/attempt/{preview_id}?locale=en", timeout=90000)
    essay = "Synthetic practice essay that must never appear in feedback."
    page.locator("textarea:visible").first.fill(essay)
    trigger = page.get_by_role("button", name="Report a problem")
    trigger.focus()
    page.keyboard.press("Enter")
    dialog = page.get_by_role("dialog")
    expect(dialog).to_be_visible()
    expect(page.locator(".ielts-timer")).to_have_attribute("aria-label", "Time remaining: 1 min left", timeout=12000)
    page.locator("dialog textarea").fill("The prompt is unclear.")
    dialog.get_by_role("button", name="Send report").click()
    expect(dialog.get_by_role("alert")).to_contain_text("could not be saved")
    assert not reports
    feedback_mode["status"] = 429
    dialog.get_by_role("button", name="Send report").click()
    expect(dialog.get_by_role("alert")).to_contain_text("Too many reports")
    assert not reports
    feedback_mode["status"] = 201
    dialog.get_by_role("button", name="Send report").click()
    expect(dialog.get_by_role("status")).to_contain_text("Report received")
    assert reports == [{"category": "BUG", "description": "The prompt is unclear.", "section": "WRITING", "question": 1}]
    dialog.get_by_role("button", name="Close").click()
    expect(page.locator("textarea:visible").first).to_have_value(essay)
    expect(trigger).to_be_focused()
    page.get_by_role("button", name="Finish test", exact=True).click()
    page.get_by_role("button", name="Finish", exact=True).click()
    expect(page.get_by_role("heading", name="Attempt complete")).to_be_visible()
    assert any(answer["answer"] == essay for answer in saved_answers)
    page.get_by_text("Writing feedback", exact=True).click()
    expect(page.get_by_text("Writing feedback is unavailable. Your response is saved.")).to_be_visible()
    expect(page.get_by_text("2 correct out of 3")).to_be_visible()
    page.get_by_role("button", name="Report a problem").click()
    page.locator("dialog textarea").fill("Feedback from results.")
    page.get_by_role("button", name="Send report").click()
    expect(page.get_by_role("dialog").get_by_role("status")).to_contain_text("Report received")
    assert len(reports) == 2
    assert all(essay not in str(report) for report in report_calls)
    print("Mock browser fixtures: in-test and results reporting, stored/failed/limited responses, retained essay, partial results and Writing unavailable", flush=True)
    page.close()

def inspect_accessible_paths(browser):
    for locale in ("en", "fr", "ar"):
        page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        page.route("**/*", lambda route: open_only_local(HOST, route))
        page.goto(f"{ORIGIN}/{locale}#private-lessons", wait_until="domcontentloaded", timeout=90000)
        expect(page.locator("#private-lessons a")).to_be_visible()
        assert page.locator("#private-lessons a").get_attribute("href").startswith("https://wa.me/")
        page.add_style_tag(content="html { font-size: 200% !important; }")
        assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), (locale, "text resizing")
        for selector in ("#hero a[href='#class-options']", "#private-lessons a", ".home-menu-button"):
            box = page.locator(selector).bounding_box()
            assert box and box["width"] >= 44 and box["height"] >= 44
            assert box["x"] >= -1 and box["x"] + box["width"] <= 391, (locale, selector, box)
        page.locator("#private-lessons a").focus()
        assert page.locator("#private-lessons a").evaluate("(e) => getComputedStyle(e).outlineStyle") != "none"
        page.close()

    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.goto(f"{ORIGIN}/fr#intake", wait_until="domcontentloaded", timeout=90000)
    link = page.locator('.home-languages a[hreflang="ar"]')
    expect(link).to_have_attribute("href", "/ar#intake")
    link.click()
    expect(page).to_have_url(f"{ORIGIN}/ar#intake")
    assert page.locator("html").get_attribute("dir") == "rtl"
    page.close()

    page = browser.new_page(java_script_enabled=False, viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.goto(f"{ORIGIN}/en", wait_until="domcontentloaded", timeout=90000)
    page.locator(".home-practice-answer summary").press("Enter")
    expect(page.get_by_text("Answer: False. Weekend hours stayed the same.")).to_be_visible()
    expect(page.locator("#hero a[href='/sample?locale=en']")).to_be_visible()
    page.close()
    print("Private referral, 200% text resizing, keyboard focus and non-script Reading fallback", flush=True)


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=BROWSER, headless=True)
        task_failures = []
        for check in (inspect_home, inspect_application, inspect_application_submission, inspect_sample, inspect_mock_landing, inspect_mock_feedback, inspect_accessible_paths):
            try:
                check(browser)
            except Exception as exc:
                task_failures.append(check.__name__)
                import traceback
                print(f"FAIL {check.__name__}: {exc}", flush=True)
                traceback.print_exc()
        browser.close()
    assert not task_failures, task_failures
