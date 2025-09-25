import { Input } from "./components/form/Input.jsx"
import { Checkbox } from "./components/form/Checkbox.JSX"
import { ProductCategoryRow } from "./components/products/ProductCategoryRow.jsx"
import { ProductRow } from "./components/products/ProductRow.jsx"
import { useState } from "react"


const PRODUCTS = [  
    {category: "Fruits", price: "$1", stocked: true, name: "Apple"},  
    {category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit"},  
    {category: "Fruits", price: "$2", stocked: false, name: "Passionfruit"},  
    {category: "Vegetables", price: "$2", stocked: true, name: "Spinach"},  
    {category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin"},  
    {category: "Vegetables", price: "$1", stocked: true, name: "Peas"}  
]

function App() {
    const [search,setSearch] = useState("")
    const [showStockedOnly,setShowStockedOnly]= useState(false)

    const visibleProducts = PRODUCTS.filter(product=>{
        if(showStockedOnly && !product.stocked){
            return false
        }
        if(search && !product.name.includes(search)){
            return false
        }
        return true
    })

    return <div className="container my-3">
        <SearchBar  
                    search={search}
                    onSearchChange={setSearch}
                    showStockedOnly={showStockedOnly} 
                    onStockedOnlyChange={setShowStockedOnly}
                    />
        <ProductTable products={visibleProducts} />
    </div>
}
function SearchBar({showStockedOnly,onStockedOnlyChange,search,onSearchChange}){
    return <div>
        <div className="mb-3">
            <Input 
                value={search} 
                onChange={onSearchChange} 
                placeholder="Rechecher..."/>
            <Checkbox 
                id="stocked" 
                checked={showStockedOnly} 
                onChange={onStockedOnlyChange}  // {/* losque je click je recois un boolean(onChange) ===> the onChange give onStockedOnlyChange a boolean ===> setShowStockedOnly take the boolean and change showStockedOnly*/}
                label="N'afficher que les produits en stock"/>
        </div>
    </div>
}



function ProductTable({products}){
    const rows = []
    let lastCategorie = null // this null alows creating the row ProductCategoryRow of Fruit then ===> lastCategorie becomes 'Fruits' so the loops keeps going with no creting untill we change to Vegetables
    for(let product of products){
        if(product.category !== lastCategorie){
            rows.push(<ProductCategoryRow key={product.category} name={product.category}/>)
        }
        lastCategorie = product.category
        rows.push(<ProductRow product={product} key={product.name}/>) // when creating a table in react we must give keys 
    }
    return <table className="table">
        <thead>
            <tr>
                <th>Nom</th>
                <th>Prix</th>
            </tr>
        </thead>
        <tbody>
            {rows}
            {/* 
                            React sees: 
                {rows} → an array of React elements.
                React is designed to handle arrays directly, so it renders each element in the array in order.
                That’s why you don’t need to write another .map() or loop — you already built the array.
             */}
        </tbody>
    </table>
}
export default App

