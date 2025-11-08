import { useState ,useEffect} from "react";

export default function Joker() {
  const URL = "https://official-joke-api.appspot.com/random_joke";

  const [joke, setJoke] = useState({ setup: "", punchline: "" });

  useEffect(() => {
    fetchJoke();
  }, []);

  const fetchJoke = async () => {
    try {
      const response = await fetch(URL);
      const data = await response.json();

      // Log the joke for debugging
      console.log(data.setup + " - " + data.punchline);

      // Update state correctly
      setJoke({ setup: data.setup, punchline: data.punchline });
    } catch (error) {
      console.error("Error fetching joke:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Joker Component</h1>
      <button onClick={fetchJoke}>Fetch Joke</button>

      {/* Display the joke */}
      <div style={{ marginTop: "20px" }}>
        <h3>{joke.setup}</h3>
        <p><b>{joke.punchline}</b></p>
      </div>
    </div>
  );
}
