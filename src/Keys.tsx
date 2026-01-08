import React, { useState, useEffect } from 'react';
import { IItem } from './index';

interface IItemExt extends IItem {
    isEditing: boolean;
}

// A single List item component
const ListItem = ({ listItem, onToggleEdit, onSaveEdit }) => {
    // Local state to manage the input value while editing
    const [editValue, setEditValue] = useState(listItem.name);

    const handleSave = () => {
        onSaveEdit(listItem.id, editValue);
        onToggleEdit(listItem.id); // Exit edit mode
    };

    return (
        <li>
            {listItem.isEditing ? (
                // Editing template
                <div>
                    <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key == 'Enter') {
                                handleSave();
                            } else if (e.key == 'Escape') {
                                onToggleEdit(listItem.id);
                            }
                        }}
                    />
                </div>
            ) : (
                // View template
                <div>
                    <span onClick={() => onToggleEdit(listItem.id)}>
                        {listItem.name}
                    </span>
                </div>
            )}
        </li>
    );
};

function sortByParam(items: IItem[], sorting: string) {
    const sorted = items.toSorted();
    if (sorting === 'DESC') sorted.reverse();
    return sorted;
}

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const sorted = sortByParam(props.initialData, props.sorting);

    const [listItems, setListItems] = useState(
        sorted.map((x) => {
            return { ...x, isEditing: false };
        }),
    );

    // Handler to toggle the isEditing state for a specific item
    const toggleEdit = (id) => {
        setListItems((x) =>
            x.map((listItem) =>
                // Create a new object for the updated item
                listItem.id === id
                    ? { ...listItem, isEditing: !listItem.isEditing }
                    : listItem,
            ),
        );
    };

    // Handler to save the edited text
    const saveEdit = (id, newText) => {
        setListItems(
            listItems.map((listItem) =>
                // Create a new object with the updated text
                listItem.id === id ? { ...listItem, name: newText } : listItem,
            ),
        );
    };

    useEffect(() => {
        setListItems((x) => sortByParam(x, props.sorting));
    }, [props.sorting]);

    return (
        <ul>
            {listItems.map((listItem) => (
                <ListItem
                    key={listItem.id}
                    listItem={listItem}
                    onToggleEdit={toggleEdit}
                    onSaveEdit={saveEdit}
                />
            ))}
        </ul>
    );
}
