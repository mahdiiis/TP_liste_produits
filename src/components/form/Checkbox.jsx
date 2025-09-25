/**
 * @param checked
 * @param onChange
 * @param label
 * @param id
 * @returns {JSX.Element}
 * @constructor
 */
export function Checkbox({checked,onChange,label,id}){
    return <div className="form-check">
        <input 
        id={id}
        type="checkbox" 
        className="form-check-input" 
        checked = {checked}
        onChange={(e)=>onChange(e.target.checked)}   //lorsque je change la valeur je vais directement envoyer le boolean  ---  the parameter onChange is the one that get a boolean (onChange(e.target.checked)) 
        />
        <label htmlFor={id} className="form-check-label">{label}</label>
    </div>   
}
