// Week 1 practice. Build feature 1 here from memory. See EXERCISE.md.
import {AccordionItem, Item} from "./AccordionItem";
import {useState} from "react";

type AutoAccordionProps = {
  items: Item[]
};

//state goes in the closest component that needs it,

export function AutoAccordion( {items}: AutoAccordionProps) {
  const [itemOpened, setItemOpened] = useState<string | null>(null);

  return (
      <div>
          {items.map(item =>
              <AccordionItem key={item.id} item={item}
                             isOpen={itemOpened === item.id}
                             onToggle={() => setItemOpened((prevItemId)=> prevItemId !== item.id ? item.id : null)}
              />)}
      </div>
  );
}
