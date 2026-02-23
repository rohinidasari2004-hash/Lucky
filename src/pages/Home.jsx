import Footer from "../Components/Footer"
import Header from "../components/Header"
const Home = () => {
  return (
    <>
         <Header/>
          
         <section className="bg-gray-900 text-white py-20 text-center">
  <h1 className="text-4xl md:text-5xl font-bold">
    Welcome to My Website--Rohini
  </h1>
  <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
    Aditya degree and Pg College
  </p>
  <div className="mt-6 flex justify-center gap-4">
    <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
      Get Started
    </button> 
  </div>
</section>
<Footer />
    </>
  )
}
export default Home