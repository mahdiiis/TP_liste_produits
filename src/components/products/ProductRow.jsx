/**
 * Ligne produit dans un tableau a 2 colonnes (nom/prix)
 * @param {{name:string,stocked:boolean,price:string}} product
 */

/*          what jsdocs means
    ProductRow expects a prop called product.
    product should have {name, stocked, price} with the correct types.
    If you pass something else, you’ll get warnings/intellisense help.
*/
export function ProductRow ({product}){
    const style = product.stocked ? undefined : {color:'red'}
    return<tr>
        <td style={style}>{product.name}</td>
        <td>{product.price}</td>
    </tr>
}