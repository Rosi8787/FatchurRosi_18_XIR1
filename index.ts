// console.log("=============================================================")
console.log("=============================================================")
console.log("STUDY CASE PERTAMA")
console.log("=============================================================")
// console.log("=============================================================")

interface Order {
    id: number
    customer: string
    menu: string
    qty: number
    price: number
}


const orders: Order[] =[
    {id:1 ,customer:"andi",menu:"Nasi Goreng", qty:2, price:20000},
    {id:2 ,customer:"budi",menu:"Mie Ayam",qty:1,price:15000},
    {id:3 , customer:"citra",menu:"Es Teh",qty:3,price:5000},
    {id:4 ,customer:"andi",menu:"Es Jeruk",qty:1,price:8000}
];
console.table(orders);

let Total = orders.map((x) => x.price * x.qty);
console.log("total harga pembelian anda adalah")
console.log(Total)

// interface Belanja{
//     customer: string
//     nominal: number
// }

// interface Pelanggan{
//   customer: string
//   nominal: number
//   id: number
// }

// const newPelanggan: Pelanggan[] =[
//   {id:1, customer:"andi", nominal:Total},

// ]

let namaCustomer = orders.map(x => x.customer)
// console.log(namaCustomer)
// console.log(Total)
let customerFormat = orders.map((item) =>
  `Nama : ${item.customer} - Rp${item.qty * item.price}`
);
console.log("Format Customer :",customerFormat);

let even = orders.filter((x) =>x.qty >1)
console.log(" yang beli lebih dari 1 = ",even)

// console.log("=============================================================")
console.log("=============================================================")
console.log("STUDY CASE KEDUA")
console.log("=============================================================")
// console.log("=============================================================")

interface Book {
    id: number
    judul:string
    kategori:string
    harga:number
    stok:number
}
function byCategory (books: Book[],kategori:string) : Book[]{
    return books.filter((x) => x.kategori === kategori)
}
const books: Book[] = [
    {id: 1, judul: 'TS Dasar', kategori: 'Pemrograman', harga: 150_000, stok: 10},
    {id: 2, judul: 'NestJS Lanjutan', kategori: 'Web', harga: 200_000, stok: 5},
    {id: 3, judul: 'Data Structures', kategori: 'Ilmu Komputer',harga: 180_000, stok: 8},
]

console.log(byCategory(books,"Web"))

let maxStokBook = books.reduce((a, b) => (a.stok > b.stok ? a : b))
maxStokBook.stok += 10
console.log("Buku dengan stok terbesar setelah ditambah:", maxStokBook)

let ringkas = books.map(b => `${b.judul} — Rp${b.harga} (Stok: ${b.stok})`)
console.log("Format Ringkas:", ringkas)

console.log("Daftar Judul Buku:")
books.forEach(b => console.log(b.judul))