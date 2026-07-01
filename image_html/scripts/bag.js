 const Convenience_fees=99;
 bagitems = JSON.parse(localStorage.getItem('bagitems')) || [];
onload();
function onload()
{
  loadbagitemsobjects();
  displaybagitems();
  displaybagsummary();
}
function displaybagsummary()
{
  let bagsummaryelement= document.querySelector('.bag-summary')

  let totalitems=bagitemobjects.length;
  let totalMRP=0;
  let totoldiscount=0;
  

bagitemobjects.forEach(bagitem =>
{
  totalMRP+=bagitem.original_price;
  totoldiscount+=bagitem.original_price-bagitem.current_price;
}
)
let finalpayment=  totalMRP-totoldiscount+99;

  bagsummaryelement.innerHTML=`
  <div class="bag-details-container">
    <div class="price-header">
      PRICE DETAILS (${totalitems} items)
    </div>

    <div class="price-item">
      <span class="price-item-tag">Total MRP</span>
      <span class="price-item-value">₹ ${totalMRP}</span>
    </div>

    <div class="price-item">
      <span class="price-item-tag">Discount on MRP</span>
      <span class="price-item-value priceDetail-base-discount">-₹ ${totoldiscount}</span>
    </div>

    <div class="price-item">
      <span class="price-item-tag">Convenience Fee</span>
      <span class="price-item-value">₹ 99</span>
    </div>

    <hr>

    <div class="price-footer">
      <span class="price-item-tag">Total Amount</span>
      <span class="price-item-value">₹ ${finalpayment}</span>
    </div>
  </div>

  <button class="btn-place-order">
    <div class="css-xjhrni">PLACE ORDER</div>
  </button>
  `;
}

function loadbagitemsobjects()
{
   bagitemobjects=  bagitems.map(itemId =>
  {
    for (let i=0;i< items.length;i++)
    {
      if(itemId==items[i].id)
      {
        return items[i];
      }
    }
  }
  );
  console.log(bagitemobjects);
}

function removefrombag(itemId)
{
  bagitems = bagitems.filter(bagitemid => bagitemid!==itemId);
   localStorage.setItem('bagitems',JSON.stringify(bagitems));
   loadbagitemsobjects();
   displaybagitems();
   displaybagicon();
   displaybagsummary();
}
function displaybagitems()
{
  let containerelement=document.querySelector('.bag-items-container');
  let innerHTML='';
  bagitemobjects.forEach(bagitem =>
  {
    innerHTML+=generateitemHTML(bagitem);
  }
   );
  containerelement.innerHTML= innerHTML;
}
function generateitemHTML(item)
{
  return `
  <div class="item-left-part">
        <img  class="bag-item-img" src="${item.item_image}"
        
        >
        <div class="item-right-part">
          <div class="company">${item.company_name}</div>
          <div class="item-name">${item.item_name}</div>
          <div class="price-container">
            <span class="current-price">₹${ item.current_price}</span>
            <span class="original-price">₹${ item.original_price}</span>
            <span class="discount-percentage">${ item.discount_percentage}%Off</span>
          </div>
          <div class="return-period">
            <span class="return-period-days">${item.return_period} days </span>return available
          </div>
           <div class="delivery-details">
            Delivered by
            <span class="delivery-details-days">${item.delivery_date}</span>
           </div>
        </div>
            <div class="remove-from-cart" onclick="removefrombag(${item.id})">X</div>
      </div>
  `;
}