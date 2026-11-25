
export type Item = {
    id: string;
    title: string;
    content: string;
};

type AccordionItemProps = {
    item: Item;
    isOpen: boolean;
    onToggle: () => void;
}

export const AccordionItem = ({item, isOpen, onToggle}: AccordionItemProps) => {


  return(
      <div className="flex flex-col gap-3 border ">
          <button onClick={onToggle}>{item.title}</button>
          {isOpen && <p>{item.content}</p>}
      </div>
  )
}