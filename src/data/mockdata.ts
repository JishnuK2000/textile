export const categories = [
{
id:"1",
name:"Sarees",
slug:"sarees",
description:"Elegant traditional sarees",
image_url:"https://kosataga.in/cdn/shop/files/2_5098f428-9d39-43ff-a473-3912556e4f46_1440x640.jpg?v=1637488774",
display_order:1,
created_at:new Date().toISOString()
},

{
id:"2",
name:"Kurtis",
slug:"kurtis",
description:"Stylish everyday kurtis",
image_url:"https://5.imimg.com/data5/UQ/TO/JX/SELLER-21585997/11-500x500.jpg",
display_order:2,
created_at:new Date().toISOString()
},

{
id:"3",
name:"Lehenga",
slug:"lehenga",
description:"Designer bridal lehengas",
image_url:"https://www.shutterstock.com/image-photo/beautiful-indian-woman-golden-orange-260nw-1734128981.jpg",
display_order:3,
created_at:new Date().toISOString()
},

{
id:"4",
name:"Salwar Suits",
slug:"salwar-suits",
description:"Elegant salwar suits",
image_url:"https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg",
display_order:4,
created_at:new Date().toISOString()
},

{
id:"5",
name:"Ethnic Sets",
slug:"ethnic-sets",
description:"Matching ethnic fashion sets",
image_url:"https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg",
display_order:5,
created_at:new Date().toISOString()
},

{
id:"6",
name:"Mens Ethnic Wear",
slug:"mens-ethnic",
description:"Kurta sets and sherwanis",
image_url:"https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg",
display_order:6,
created_at:new Date().toISOString()
},

{
id:"7",
name:"Modern Dresses",
slug:"modern-dresses",
description:"Trendy modern fashion",
image_url:"https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg",
display_order:7,
created_at:new Date().toISOString()
},

{
id:"8",
name:"Casual Wear",
slug:"casual-wear",
description:"Comfortable daily wear",
image_url:"https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg",
display_order:8,
created_at:new Date().toISOString()
},

{
id:"9",
name:"Festive Collection",
slug:"festive",
description:"Festive special outfits",
image_url:"https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg",
display_order:9,
created_at:new Date().toISOString()
},

{
id:"10",
name:"Bridal Collection",
slug:"bridal",
description:"Premium bridal fashion",
image_url:"https://www.weddingplz.com/blog/wp-content/uploads/Picsart_23-09-08_19-52-24-877-1024x683.jpg",
display_order:10,
created_at:new Date().toISOString()
}
];
export const products = [

{
id:"1",
category_id:"2",
name:"Floral Cotton Kurti",
slug:"floral-cotton-kurti",
description:"Comfortable floral printed cotton kurti",
price:1299,
image_url:"https://5.imimg.com/data5/UQ/TO/JX/SELLER-21585997/11-500x500.jpg",
fabric:"Cotton",
fit:"Regular",
sleeves:"3/4 Sleeve",
neck:"Round Neck",
occasion:"Casual",
sizes:["S","M","L","XL"],
colors:["Maroon","Beige"],
is_featured:true,
is_new_arrival:true,
is_best_seller:false,
rating:4.5,
created_at:new Date().toISOString()
},

{
id:"2",
category_id:"1",
name:"Silk Party Saree",
slug:"silk-party-saree",
description:"Elegant silk saree for festive occasions",
price:3999,
image_url:"https://sudathi.com/cdn/shop/articles/Untitled_design_1_-compressed_821d4bc0-a896-4db2-88eb-883cac27cfc9.jpg?v=1767015000",
fabric:"Silk",
fit:"",
sleeves:"",
neck:"",
occasion:"Festive",
sizes:[],
colors:["Red","Gold"],
is_featured:true,
is_new_arrival:false,
is_best_seller:true,
rating:4.8,
created_at:new Date().toISOString()
},

{
id:"3",
category_id:"3",
name:"Designer Lehenga Set",
slug:"designer-lehenga-set",
description:"Luxury bridal lehenga set",
price:6999,
image_url:"https://images.pexels.com/photos/291759/pexels-photo-291759.jpeg",
fabric:"Silk",
fit:"Regular",
sleeves:"",
neck:"",
occasion:"Wedding",
sizes:["S","M","L"],
colors:["Pink","Gold"],
is_featured:false,
is_new_arrival:false,
is_best_seller:true,
rating:4.7,
created_at:new Date().toISOString()
},

{
id:"4",
category_id:"4",
name:"Embroidered Salwar Suit",
slug:"embroidered-salwar-suit",
description:"Elegant embroidered salwar suit",
price:2499,
image_url:"https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg",
fabric:"Cotton Blend",
fit:"Regular",
sleeves:"Full Sleeve",
neck:"V Neck",
occasion:"Festive",
sizes:["S","M","L","XL"],
colors:["Green","Maroon"],
is_featured:true,
is_new_arrival:false,
is_best_seller:false,
rating:4.4,
created_at:new Date().toISOString()
},

{
id:"5",
category_id:"7",
name:"Elegant Evening Dress",
slug:"evening-dress",
description:"Stylish modern evening dress",
price:3299,
image_url:"https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg",
fabric:"Georgette",
fit:"Slim",
sleeves:"Sleeveless",
neck:"Square Neck",
occasion:"Party",
sizes:["S","M","L"],
colors:["Black","Red"],
is_featured:false,
is_new_arrival:true,
is_best_seller:false,
rating:4.6,
created_at:new Date().toISOString()
},

{
id:"6",
category_id:"6",
name:"Men's Kurta Set",
slug:"mens-kurta-set",
description:"Traditional men's kurta set",
price:1799,
image_url:"https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg",
fabric:"Cotton",
fit:"Regular",
sleeves:"Full Sleeve",
neck:"Mandarin",
occasion:"Festive",
sizes:["M","L","XL"],
colors:["White","Blue"],
is_featured:true,
is_new_arrival:false,
is_best_seller:true,
rating:4.5,
created_at:new Date().toISOString()
},

{
id:"7",
category_id:"8",
name:"Casual Linen Kurti",
slug:"casual-linen-kurti",
description:"Lightweight casual linen kurti",
price:1099,
image_url:"https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg",
fabric:"Linen",
fit:"Regular",
sleeves:"3/4 Sleeve",
neck:"Round",
occasion:"Casual",
sizes:["S","M","L"],
colors:["Beige","Brown"],
is_featured:false,
is_new_arrival:true,
is_best_seller:false,
rating:4.2,
created_at:new Date().toISOString()
},

{
id:"8",
category_id:"10",
name:"Bridal Designer Lehenga",
slug:"bridal-lehenga",
description:"Premium bridal lehenga",
price:12999,
image_url:"https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg",
fabric:"Silk",
fit:"Regular",
sleeves:"",
neck:"",
occasion:"Wedding",
sizes:["S","M","L"],
colors:["Red","Gold"],
is_featured:true,
is_new_arrival:false,
is_best_seller:true,
rating:4.9,
created_at:new Date().toISOString()
}

];

export const testimonials = [
  {
    id: "1",
    customer_name: "Anjali Nair",
    content: "Beautiful collection and amazing fabric quality.",
    rating: 5,
    created_at: new Date().toISOString()
  },
  {
    id: "2",
    customer_name: "Meera Krishnan",
    content: "Stylish kurtis at affordable prices.",
    rating: 4,
    created_at: new Date().toISOString()
  },
  {
    id: "3",
    customer_name: "Rahul Menon",
    content: "Great customer service and fast delivery.",
    rating: 5,
    created_at: new Date().toISOString()
  }
];