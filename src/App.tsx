import "./styles.css";
import { AutoAccordion } from "./accordion/AutoAccordion";
import {ITEMS} from "./accordion/items";

// Practice branch: only the exercise renders. The user directory and signup form are still on main.
export default function App() {
  return (
    <div className="App">
      <AutoAccordion items={ITEMS}/>
    </div>
  );
}
