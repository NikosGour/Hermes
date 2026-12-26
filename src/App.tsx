import {useState} from "react";
import {commands} from "@/bindings";
import "./App.css";
import {Button} from "@/components/ui/button.tsx";
import {Input} from "@/components/ui/input.tsx";

function App() {
    const [greetMsg, setGreetMsg] = useState("");
    const [name, setName] = useState("");

    async function greet() {
        // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
        setGreetMsg(await commands.greet(name));
    }

    return (
        <main className="container">
            <h1>Welcome to Tauri + React</h1>
            <p>Click on the Tauri, Vite, and React logos to learn more.</p>

            <form
                className="row"
                onSubmit={(e) => {
                    e.preventDefault();
                    greet();
                }}
            >
                <Input
                    id="greet-input"
                    onChange={(e) => setName(e.currentTarget.value)}
                    placeholder="Enter a name..."
                />
                <Button type="submit" onClick={() => console.log("nikos")}>Greet</Button>
            </form>
            <p>{greetMsg}</p>
        </main>
    );
}

export default App;
