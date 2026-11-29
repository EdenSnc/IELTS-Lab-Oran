"""Local-only browser acceptance checks for the IELTSLab redesign."""
from datetime import date, timedelta
import os
import re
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
    sizes = ((1440, 900), (1024, 900), (820, 1180), (768, 1024), (390, 844), (320, 720))
    for locale in ("en", "fr", "ar"):
        for width, height in sizes:
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            page.route("**/*", lambda route: open_only_local(HOST, route))
            page.goto(f"{ORIGIN}/{locale}", wait_until="domcontentloaded", timeout=90000)
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), (locale, width)
            assert page.locator(".home-original-nav").evaluate("""nav => [...nav.querySelectorAll('a,button')]
                .filter(control => control.getClientRects().length)
                .every(control => {
                    const box = control.getBoundingClientRect();
                    return box.left >= 0 && box.right <= innerWidth;
                })"""), (locale, width, "clipped navigation control")
            assert page.locator("html").get_attribute("dir") == ("rtl" if locale == "ar" else "ltr")
            action = page.locator("#hero a[href='#intake']")
            box = action.bounding_box()
            assert box and box["y"] + box["height"] <= height and box["height"] >= 44
            assert page.locator("#hero .hero-ielts").inner_text() == "IELTS"
            assert page.locator("#hero .hero-ielts").evaluate("(e)=>getComputedStyle(e).color") == "rgb(196, 22, 44)"
            assert page.locator("#hero mark").count() == 1
            assert page.locator("#mock-test a").get_attribute("href") == f"/{locale}/mock-test/start"
            assert page.locator("#lead-magnet .hero-mock-action").get_attribute("href") == f"/{locale}/mock-test/start"
            assert page.locator("#hero input[type=radio]").count() == 0
            assert page.locator("#facility .venue-place bdi").inner_text() == "CCE School"
            if width == 390:
                nav = page.locator(".home-original-nav a[href='/"+locale+"#intake']:visible").first
                assert nav.bounding_box()["height"] >= 44
                nav.click()
                expect(page.locator("#intake form input[name=classFormat]:visible")).to_have_count(2)
            page.close()
        print(f"{locale}: six viewports, visible navigation, red IELTS, highlighter, direct CTA and mock route", flush=True)


def inspect_application(browser):
    future = str(date.today() + timedelta(days=14))
    for mode in ("group", "private", "no-times", "failure"):
        page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        page.route("**/*", lambda route: open_only_local(HOST, route))
        slot = {"id": "44fbdf15-3ed5-4084-9aff-12db3845ce92", "days": ["tuesday"], "startMinutes": 540, "endMinutes": 660}
        page.route("**/api/cohort/time-blocks", lambda route: route.fulfill(json={"blocks": [] if mode == "no-times" else [slot]}))
        submissions = []
        def capture(route):
            submissions.append(route.request.post_data_json)
            if mode == "failure" and len(submissions) == 1:
                route.fulfill(status=503, json={"error": "SYNTHETIC_STORAGE_FAILURE"})
            else:
                route.fulfill(status=201, json={"success": True})
        page.route("**/api/leads", capture)
        page.goto(f"{ORIGIN}/fr?utm_source=ieltslab&utm_medium=poster&utm_content=fixture&il_scan={DEMO_SCAN}#intake", wait_until="domcontentloaded", timeout=90000)
        form = page.locator("#intake form")
        format_value = "private" if mode == "private" else "group"
        form.locator(f'[name=classFormat][value={format_value}]').check()
        form.get_by_role("button", name="Commencer").click()
        form.locator('[name=fullName]').fill('Profil synthétique')
        form.locator('[name=email]').fill('fictional-review@example.com')
        form.locator('[name=discoverySource]').select_option('poster')
        if mode not in ("private", "no-times"):
            form.locator('[name=timeBlockId]').check()
        else:
            expect(form.locator('[name=timeBlockId]')).to_have_count(0)
        phone = form.locator('[name=phone]')
        if mode == "group":
            phone.fill('123456789')
            form.get_by_role("button", name="Suivant").click()
            expect(form.get_by_role("alert")).to_contain_text("Entrez un numéro WhatsApp")
        phone.fill('05 55 00 00 00')
        form.get_by_role("button", name="Suivant").click()
        if mode == "group":
            form.get_by_role("button", name="Retour").click()
            expect(phone).to_have_value('05 55 00 00 00')
            form.get_by_role("button", name="Suivant").click()
        form.locator('label:has([name=bookedExam][value=no])').click()
        form.locator('[name=targetExamDate]').fill(future)
        form.get_by_role("button", name="Suivant").click()
        form.locator('[name=purpose]').select_option('higher_education')
        form.locator('[name=universityAdmission]').select_option('yes')
        form.locator('[name=targetCountry]').fill('Canada')
        form.locator('[name=targetBand]').select_option('6.5')
        form.get_by_role("button", name="Suivant").click()
        form.locator('[name=takenIelts]').select_option('no')
        form.locator('label:has([name=challengingModules][value=writing])').click()
        form.locator('[name=englishLevel]').select_option('B1')
        form.locator('[name=urgencyAndObstacles]').fill('Exemple fictif utilisé uniquement pour vérifier le formulaire.')
        form.get_by_role("button", name="Suivant").click()
        form.locator('[name=commitmentAccepted]').check()
        form.get_by_role("button", name="Envoyer la candidature").click()
        if mode == "failure":
            expect(form.get_by_role('alert')).to_be_visible()
            expect(form.locator('[name=fullName]')).to_have_value('Profil synthétique')
            form.get_by_role("button", name="Envoyer la candidature").click()
        expect(page.get_by_role("heading",name="Candidature envoyée avec succès.")).to_be_visible()
        for data in submissions:
            assert data["scanId"] == DEMO_SCAN
            assert data["phone"] == "+213555000000"
            assert data["application"]["schemaVersion"] == 4
            assert data["application"]["format"] == format_value
            assert data["application"]["targetBand"] == "6.5"
            assert data["application"]["timeBlockId"] == (slot['id'] if mode not in ("private", "no-times") else None)
        if mode == "failure":
            assert submissions[0]["submissionId"] == submissions[1]["submissionId"]
        print(f"Synthetic {mode}: five steps, retained answers, QR and saved receipt", flush=True)
        page.close()


def inspect_sample(browser):
    page = browser.new_page()
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.goto(f"{ORIGIN}/sample?locale=en")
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
    page.get_by_role("link", name="Apply for IELTS classes").click()
    expect(page).to_have_url(f"{ORIGIN}/en#intake", timeout=45000)
    page.close()
    print("Standalone Reading sample: question selection, finish and score 1 / 5", flush=True)

def inspect_mock_landing(browser):
    page = browser.new_page()
    page.route("**/*", lambda route: open_only_local(HOST, route))
    response = page.goto(f"{ORIGIN}/en/mock-test", wait_until="domcontentloaded", timeout=90000)
    assert response and response.status == 200
    assert "noindex" not in response.headers.get("x-robots-tag", "").lower()
    expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", "https://www.ieltslab.org/en/mock-test")
    expect(page.locator('main a[href="/en/mock-test/start"]')).to_be_visible()
    page.goto(f"{ORIGIN}/sim/test-1", timeout=90000)
    expect(page).to_have_url(f"{ORIGIN}/en/auth/sign-up?next=%2Fen%2Fmock-test")
    expect(page.get_by_role("heading", name="Create your account")).to_be_visible()
    expect(page.get_by_role("link", name="Sign in", exact=True)).to_have_attribute("href", "/en/auth/sign-in?next=%2Fen%2Fmock-test")
    assert "3,900" not in page.locator("main").inner_text()
    assert "checkout" not in page.locator("main").inner_text().lower()
    page.close()
    print("Mock entry: direct account creation and the correct return path on sign-in", flush=True)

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
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.goto(f"{ORIGIN}/fr#intake", wait_until="domcontentloaded", timeout=90000)
    switch = page.locator('#mobile-nav-menu a[href="/ar#intake"]')
    switch.wait_for(state="attached", timeout=45000)
    page.locator(".home-original-nav button[aria-controls=mobile-nav-menu]").click()
    expect(page.locator(".home-original-nav button[aria-controls=mobile-nav-menu]")).to_have_attribute("aria-expanded", "true")
    expect(switch).to_be_visible()
    switch.click()
    expect(page).to_have_url(f"{ORIGIN}/ar#intake")
    page.add_style_tag(content="html { font-size: 200% !important; }")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    page.close()

    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page.route("**/*", lambda route: open_only_local(HOST, route))
    page.goto(f"{ORIGIN}/en#facility", wait_until="domcontentloaded", timeout=90000)
    page.locator('#mobile-nav-menu a[href="/fr#facility"]').wait_for(state="attached", timeout=45000)
    expect(page.locator("#facility iframe")).to_have_attribute("src", re.compile(r"https://www\.google\.com/maps/embed\?.*CCE%20Millennium%20Oran"))
    directions = page.locator("#facility .venue-map a")
    expect(directions).to_have_count(1)
    expect(directions).to_have_attribute("href", "https://www.google.com/maps?cid=2753081087660591364")
    bubble = page.get_by_role("button", name="Important announcements · IELTSLab Oran")
    bubble.press("Enter")
    notice = page.get_by_role("link", name="Important announcements · IELTSLab Oran")
    expect(notice).to_have_attribute("href", "/en/articles/first-ielts-preparation-cohort-oran")
    expect(notice).to_be_focused()
    notice.press("Escape")
    expect(bubble).to_be_focused()
    expect(notice).not_to_be_visible()
    portrait = page.locator(".instructor-portrait")
    assert portrait.evaluate("(e) => getComputedStyle(e).objectFit") == "contain"
    print("Preserved French poster fragment, Arabic text resize, uncropped portrait, inline map control and keyboard announcement bubble", flush=True)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=BROWSER, headless=True)
        task_failures = []
        for check in (inspect_home, inspect_application, inspect_sample, inspect_mock_landing, inspect_mock_feedback, inspect_accessible_paths):
            try:
                check(browser)
            except Exception as exc:
                task_failures.append(check.__name__)
                import traceback
                print(f"FAIL {check.__name__}: {exc}", flush=True)
                traceback.print_exc()
        browser.close()
    assert not task_failures, task_failures
