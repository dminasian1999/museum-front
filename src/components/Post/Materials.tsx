import {allMaterials} from "../../utils/constants";

// Keep any legacy materials when an editor saves an existing record.
export default function Materials({selected = []}: {selected?: string[]}) {
    const options = Array.from(new Set([...allMaterials, ...selected]));
    return (
        <details className="catalog-materials">
            <summary>Materials</summary>
            <div>
                {options.map(value => (
                    <label key={value}>
                        <input type="checkbox" name="materials" value={value}
                               defaultChecked={selected.includes(value)}/>
                        {value}
                    </label>
                ))}
            </div>
        </details>
    );
}
