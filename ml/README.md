# SMS Spam Detection (frontend)

## Run (Node.js 18+)
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build in dist/

## Connect the backend
Set API_URL in `src/config/apiConfig.js` to the full endpoint, e.g. `http://localhost:5000/predict`.
The backend must allow CORS from http://localhost:5173.

## Match the response format (`src/services/api.js`)
Assumed request: POST JSON `{ "message": "..." }`
- Different request key: edit `buildRequestBody`.
- Different response: edit `mapResponse` so it returns true for spam, false otherwise.

Example, for `{ "data": { "class": "spam" } }`:

    const raw = data?.data?.class;
