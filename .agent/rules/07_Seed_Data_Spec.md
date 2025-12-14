---
trigger: always_on
---

# 07_Seed_Data_Spec.md

## 1. Seed Strategy
Use this JSON structure to populate the database during `npm run dev` initialization or via a "Load Demo Data" button in Settings.
* **Note:** All IDs are UUID v4.
* **Audio:** The `audio_blobs` table is seeded with a placeholder; in a real app, this would be binary data.

## 2. Golden Record: "French Basics"
```json
{
  "collections": [
    {
      "id": "c1_uuid_v4",
      "name": "French Core",
      "ttsVoiceId": "fr-FR-Standard-A",
      "createdAt": "2023-10-01T10:00:00Z",
      "lastActivityAt": "2023-10-02T14:30:00Z"
    }
  ],
  "cards": [
    {
      "id": "card1_uuid_v4",
      "collectionId": "c1_uuid_v4",
      "type": "word",
      "front": "chat",
      "back": "cat",
      "meta": "masculine noun",
      "status": "mastered",
      "nextReviewDate": "2023-10-05T10:00:00Z",
      "stats": {
        "due": "2023-10-05T10:00:00Z",
        "stability": 2.0,
        "difficulty": 1.5,
        "elapsed_days": 1,
        "scheduled_days": 3,
        "reps": 2,
        "lapses": 0,
        "state": 2,
        "last_review": "2023-10-02T14:30:00Z"
      },
      "audioId": "audio1_uuid_v4"
    },
    {
      "id": "card2_uuid_v4",
      "collectionId": "c1_uuid_v4",
      "type": "sentence",
      "front": "Le chat mange la souris.",
      "back": "The cat eats the mouse.",
      "meta": null,
      "status": "seen",
      "nextReviewDate": "2023-10-01T09:00:00Z",
      "stats": {
        "due": "2023-10-01T09:00:00Z",
        "stability": 0.5,
        "difficulty": 6.0,
        "elapsed_days": 0,
        "scheduled_days": 0,
        "reps": 1,
        "lapses": 0,
        "state": 1,
        "last_review": "2023-10-01T09:00:00Z"
      },
      "audioId": null
    },
    {
      "id": "card3_uuid_v4",
      "collectionId": "c1_uuid_v4",
      "type": "word",
      "front": "chien",
      "back": "dog",
      "meta": "masculine noun",
      "status": "new",
      "nextReviewDate": null,
      "stats": null,
      "audioId": null
    }
  ],
  "storyblocks": [
    {
      "id": "block1_uuid_v4",
      "collectionId": "c1_uuid_v4",
      "title": "Le Chat et Le Chien",
      "content": "Le chat mange la souris.\nLe chien regarde le chat.",
      "linkedCardIds": ["card2_uuid_v4"]
    }
  ],
  "audio_blobs": [
    {
      "id": "audio1_uuid_v4",
      "mimeType": "audio/webm",
      "size": 1024,
      "data": "PLACEHOLDER_BASE64_STRING_FOR_TESTING"
    }
  ]
}