/* Central catalogue. Add verified products here; empty by design until real catalogue details are supplied.
Example:
{ id:"item-001", slug:"product-name", name:"Product name", category:"Daily Wellness", price:2500, compareAt:3000, image:"/assets/images/product-name.webp", gallery:["/assets/images/product-name.webp"], description:"Verified product description.", specs:["Pack size: ..."], stock:12, featured:true, newest:true, popularity:10, variations:[] }
*/
window.PRODUCTS = [];
window.CATEGORIES = [
 {name:"Daily Wellness",slug:"daily-wellness",image:"https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=700&auto=format&fit=crop",description:"Thoughtful essentials for everyday routines."},
 {name:"Nutrition",slug:"nutrition",image:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&auto=format&fit=crop",description:"Explore nutrition-focused products."},
 {name:"Personal Care",slug:"personal-care",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop",description:"Make space for considered self-care."},
 {name:"Mind & Rest",slug:"mind-and-rest",image:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&auto=format&fit=crop",description:"Build a calmer daily rhythm."}
];