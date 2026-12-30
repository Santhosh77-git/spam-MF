# MF_D SMS Spam Detection

## Run locally (Node.js 18+)

    npm install
    npm run dev

Open http://localhost:5173 and select **Click to enter** to open the message checker after the short MF_D loading animation. Select **Dashboard** in the checker header to open scan history; that navigation also shows the loading animation.

## Dashboard and message checks

- The checker sends each message to your ML backend. The separate dashboard stores successful results in a table with a serial number, checked message, spam classification, and spam probability. History is saved in this browser's local storage.
- Set `API_URL` in `src/config/apiConfig.js` to the full prediction endpoint. If it is unset, or the backend does not return a spam probability, the checker displays an error and does not save a result.
- The backend must allow CORS from `http://localhost:5173`.

The backend receives a POST JSON body `{ "message": "..." }`. It must return a spam label in `prediction`, `result`, `label`, or `is_spam` (also supported inside a `data` object) and a spam probability, for example:

    { "prediction": "spam", "spam_probability": 0.92 }

Supported spam probability fields are `spam_probability`, `spamProbability`, `probability`, or `probabilities.spam`; a `confidence` field is also accepted as confidence in the predicted class. Probabilities must be numbers from 0 to 1 or percentages from 0 to 100.

## Production note

Browser-local history is not encrypted or shared across devices. Use protected storage before saving sensitive messages.
