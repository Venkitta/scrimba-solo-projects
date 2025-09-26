import "flag-icons/css/flag-icons.min.css";
import { useState, useEffect } from "react";
import { CohereClientV2 } from "cohere-ai";

const cohere = new CohereClientV2({
        token: 'your api key',
    });

export default function Card (){
    const [input, setInput] = useState("");
    const [debouncedInput, setDebouncedInput] = useState("");
    const [selected, setSelected] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState("");



    useEffect(() => {
    const handler = setTimeout(() => {

      setDebouncedInput(input);

        }, 500);

        return () => clearTimeout(handler);

    }, [input]);

    async function translateCohere(text, language) {
        const messages = [
        {role: 'system', content: 'Translate the given input in to the provided language, nothing else. Just the translation. provide the transliteration in english  as well, but only if the provided language is Japanese.'},
        {
          role: 'user',
          content: `translate ${text} in to ${language}`,
        }
    ]

        try {
            const response = await cohere.chat({
            model: 'command-a-03-2025', // Replace with the desired model
            messages: messages
            });

            return response
        
        } catch (error) {
        console.error('Error calling Cohere API:', error);
        }
    }

    async function handleTranslate() {
        if (result) {
            // reset to start over
            setInput("");
            setDebouncedInput("");
            setSelected("");
            setResult("");
            return;
        }

        if (!debouncedInput) {
            alert("Please enter some text first.");
            return;
        }
        if (!selected) {
            alert("Please select a language.");
            return;
        }

        setLoading(true);
        try {
            const translation = await translateCohere(debouncedInput, selected);
            setResult(translation.message.content[0].text);
            // You could display the result in state instead of console.log
        } catch (err) {
            console.error("Translation failed:", err);
        } finally {
            setLoading(false);
        }
    }

    const options = [
                        { value: "French", label: 'French', flag: "fi fi-fr" },
                        { value: "Spanish", label: 'Spanish', flag: "fi fi-es" },
                        { value: "Japanese", label: 'Japanese', flag: "fi fi-jp" },
                    ];

    return <div className="bg-white w-[1000px] h-[610px] flex items-center justify-center shadow-[0_5px_30px_rgba(0,0,0,0.1)]">
        <div className="w-[928px] h-[550px] border-4 border-black rounded-xl flex flex-col items-center">
            <h3 className="text-[035A9D] text-4xl pt-[24px] pb-[24px] font-semibold">Text to translate 👇</h3>
            <input 
                id="user-input"  
                type="text" 
                placeholder="Type something..."
                className="bg-[#EFF0F4] w-[850px] h-[118px] rounded-xl p-5 text-2xl"
                value={input}
                onChange={(e) => setInput(e.target.value)}/>
            
            {!result ? (<>
                <h3 className="text-[035A9D] text-4xl font-semibold pt-[25px] pb-[35px]">Select language 👇</h3>
                <fieldset>
                    <div className="flex gap-10 items-center justify-center">
                        {options.map((opt) => (
                        <label
                            key={opt.value}
                            className={`flex items-center gap-2 cursor-pointer px-10 py-1 rounded-xl shadow-[0_5px_30px_rgba(0,0,0,0.1)]
                            ${selected === opt.value ? "bg-gradient-to-br from-emerald-200 via-lime-50 to-teal-300" : "bg-gradient-to-br from-indigo-100 via-fuchsia-50 to-violet-200"}`}
                        >
                            {/* Hide the radio visually but keep it accessible */}
                            <input
                                type="radio"
                                name="choices"
                                value={opt.value}
                                checked={selected === opt.value}
                                onChange={(e) => setSelected(e.target.value)}
                                className="hidden"
                                />
                            <span className="text-[30px] font-bold">{opt.label}</span>
                            <span className={opt.flag}></span>
                        </label>
                        ))}
                    </div>
                </fieldset>
            </>):(<>
            <h3 className="text-[035A9D] text-4xl font-semibold mt-5">{selected} Translation👇</h3>
          <div className="bg-[#E0E7FF] w-[850px] h-[118px] rounded-xl p-5 text-2xl font-bold flex items-center justify center mt-5">
            {result}
          </div>
        </>)}
            <button
                onClick={handleTranslate}
                disabled={loading}
                className={`w-[850px] h-[80px] text-5xl font-bold text-white rounded-lg mt-[35px]
                ${
                    loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-violet-600 via-violet-600 to-indigo-600 cursor-pointer"
                }`}
                >
                {loading
                    ? "Translating..."
                    : result
                    ? "Start Over"
                    : "Translate"}
            </button>
            </div>
    </div>
}