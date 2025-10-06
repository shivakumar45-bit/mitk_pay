import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import recordBookImg from "@/assets/record-book.jpg";
import assignmentBookImg from "@/assets/assignment-book.jpg";

const products = [
  {
    id: 1,
    name: "Record Book",
    description: "Professional record book for lab experiments and practical work",
    price: 120,
    image: recordBookImg,
    stock: 45,
  },
  {
    id: 2,
    name: "Assignment Book",
    description: "Quality assignment book with 100 pages for all your coursework",
    price: 80,
    image: assignmentBookImg,
    stock: 62,
  },
  {
    id: 3,
    name: "Record Book (Premium)",
    description: "Premium quality record book with extra pages and durable binding",
    price: 180,
    image: recordBookImg,
    stock: 28,
  },
  {
    id: 4,
    name: "Assignment Book (Bundle)",
    description: "Pack of 3 assignment books at a discounted price",
    price: 210,
    image: assignmentBookImg,
    stock: 35,
  },
];

const Products = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar />
      <main className="container py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">Academic Materials</h1>
          <p className="text-lg text-muted-foreground">
            Browse our collection of quality academic materials for MITK students
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Products;
