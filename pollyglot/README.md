# 🌐 Text Translator App

This is a React-based translation app powered by the **Cohere API**.  
It allows users to type text, select a target language, and translate the input with one click.  

---

## ✨ Features

- 📝 **Live Input**: Users can type text into a styled input box.  
- ⏳ **Debounced Input**: The app only captures text after the user stops typing (500ms).  
- 🌍 **Language Selection**: Choose from French 🇫🇷, Spanish 🇪🇸, or Japanese 🇯🇵.  
- 🎨 **Dynamic UI**:
  - Highlights selected language in a colored label.  
  - Input and output boxes styled with consistent sizes and rounded corners.  
- 🔄 **Translation Flow**:
  - Translate button validates input + language selection.  
  - Shows **“Translating…”** state until response is received.  
  - Displays translation in a result box (different color from input).  
  - Language selection is hidden after translation.  
  - Button turns into **“Start Over”** to reset.  
- ⚡ **Cohere API Integration**: Sends input + language to Cohere and fetches translations.  

---

## 🖼️ Screenshots

1. Initial screen with input + language options  
   ![Landing Page](./screenshots/pollyglot-landing-page.png)

2. Selecting a language  
   ![French](./screenshots/french-selected.png)

3. Translation loading 
   ![Loading page](./screenshots/french-loading.png)

4. Translation complete 
   ![French Translation](./screenshots/french-translated.png)

5. Japanese translation with transliteration
   ![Japanese Translation](./screenshots/japanese-translated.png)

---
