import { useState } from "react";

const customDictionary = {
    teh: "the",
    wrok: "work",
    fot: "for",
    exampl: "example",
};

function SpellCheckApp() {
    const [text, setText] = useState("");
    const [suggestion, setSuggestion] = useState("");

    const checkSpelling = (value) => {
        if (!value.trim()) {
            setSuggestion("");
            return;
        }

        const words = value.split(/\s+/);

        for (let word of words) {
            const cleanedWord = word.toLowerCase().replace(/[^a-z]/g, "");

            if (customDictionary[cleanedWord]) {
                setSuggestion(
                    `Did you mean: ${customDictionary[cleanedWord]}?`
                );
                return;
            }
        }

        setSuggestion("");
    };

    const handleChange = (e) => {
        const value = e.target.value;
        setText(value);
        checkSpelling(value);
    };

    return (
        <div>
            <h1>Spell Check and Auto-Correction</h1>

            <textarea value={text} onChange={handleChange} rows={6} cols={60} />

            {suggestion && <p>{suggestion}</p>}
        </div>
    );
}

export default SpellCheckApp;
