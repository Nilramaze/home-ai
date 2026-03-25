# Home AI Prototype

Ein lokales Chat-System mit Frontend, Backend, n8n und Ollama.

## Architektur

Frontend (React/Vite) → Backend (Node/Express) → n8n Webhook → Ollama LLM → Antwort zurück.

## Voraussetzungen

- Docker und Docker Compose

## Setup

1. Klone oder kopiere das Projekt.

2. Baue und starte die Services (Ollama mit Modell wird automatisch gebaut):

   ```bash
   docker-compose up --build
   ```

   ```bash
   docker-compose up --build
   ```

3. Öffne http://localhost:3000 für das Frontend.

4. Für n8n: http://localhost:5678 (User: user, Password: password)

5. Importiere den Workflow aus `n8n/workflow.json` in n8n.

## Verwendung

- Chat: Sende Nachrichten, die über das Backend an n8n und dann an Ollama gehen.
- Settings: Passe System Prompt etc. an (gespeichert in localStorage).

## Erweiterungen

- Streaming: Implementiere Server-Sent Events.
- History: Speichere in DB.
- Persistent Settings: Verwende eine DB im Backend.