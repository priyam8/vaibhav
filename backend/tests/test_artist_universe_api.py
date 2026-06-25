"""Backend API tests for Vaibhav Kundra — Artist Universe API.
Covers: root, bookings (POST/GET, validation), fan-messages (POST/GET), stats."""
import time
import uuid


class TestRoot:
    def test_root_welcome(self, api_client, base_url):
        r = api_client.get(f"{base_url}/api/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert "Vaibhav Kundra" in data["message"]


class TestBookings:
    """POST/GET /api/bookings + validation."""

    def test_create_booking_full_payload(self, api_client, base_url):
        marker = f"TEST_{uuid.uuid4().hex[:8]}"
        payload = {
            "name": f"TEST User {marker}",
            "email": f"test_{marker.lower()}@example.com",
            "phone": "+919999999999",
            "company": "TEST Brand",
            "event_type": "Concert",
            "budget": "Under \u20b95 Lakh",
            "event_date": "2026-06-12T00:00:00.000Z",
            "location": "Mumbai, India",
            "audience_size": "5,000",
            "message": f"Booking test {marker}",
        }
        r = api_client.post(f"{base_url}/api/bookings", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        # Echoed fields
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["event_type"] == "Concert"
        # Server-generated
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data
        assert data.get("status") == "new"

        # GET to verify persistence (list, newest first)
        time.sleep(0.3)
        gr = api_client.get(f"{base_url}/api/bookings")
        assert gr.status_code == 200
        rows = gr.json()
        assert isinstance(rows, list) and len(rows) >= 1
        ids = [row["id"] for row in rows]
        assert data["id"] in ids
        # Most-recent-first: our just-created one should be index 0 (or near top)
        assert rows[0]["id"] == data["id"] or data["id"] in ids[:5]

    def test_missing_name_returns_422(self, api_client, base_url):
        payload = {"email": "x@example.com", "event_type": "Concert"}
        r = api_client.post(f"{base_url}/api/bookings", json=payload)
        assert r.status_code == 422

    def test_missing_email_returns_422(self, api_client, base_url):
        payload = {"name": "Someone", "event_type": "Concert"}
        r = api_client.post(f"{base_url}/api/bookings", json=payload)
        assert r.status_code == 422

    def test_missing_event_type_returns_422(self, api_client, base_url):
        payload = {"name": "Someone", "email": "x@example.com"}
        r = api_client.post(f"{base_url}/api/bookings", json=payload)
        assert r.status_code == 422

    def test_invalid_email_returns_422(self, api_client, base_url):
        payload = {"name": "Someone", "email": "not-an-email", "event_type": "Concert"}
        r = api_client.post(f"{base_url}/api/bookings", json=payload)
        assert r.status_code == 422


class TestFanMessages:
    def test_create_and_list_fan_message(self, api_client, base_url):
        marker = uuid.uuid4().hex[:8]
        payload = {"name": f"TEST_{marker}", "message": f"hello {marker}"}
        r = api_client.post(f"{base_url}/api/fan-messages", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["message"] == payload["message"]
        assert "id" in data and "created_at" in data

        gr = api_client.get(f"{base_url}/api/fan-messages")
        assert gr.status_code == 200
        rows = gr.json()
        assert any(row["id"] == data["id"] for row in rows)


class TestStats:
    def test_stats_returns_counts(self, api_client, base_url):
        r = api_client.get(f"{base_url}/api/stats")
        assert r.status_code == 200
        data = r.json()
        assert "total_bookings" in data
        assert "total_fan_messages" in data
        assert isinstance(data["total_bookings"], int)
        assert isinstance(data["total_fan_messages"], int)
        assert data["total_bookings"] >= 1  # we created at least one above
        assert data["total_fan_messages"] >= 1
