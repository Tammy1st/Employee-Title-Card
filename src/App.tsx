import Card1 from "./components/Card1";
import Card2 from "./components/Card2";
import Card3 from "./components/Card3";


const App = () => {
  const quotes = [
    {
      name: "Maria Rodriguez",
      title: "Marketing Manager",
      bio: "Manages digital marketing campaigns and social media strategy. Highly skilled in SEO and content creation.",
    },
    {
      name: "Theodore Carter Junior",
      title: "Customer Service Representative",
      bio: "Handles customer inquiries and provides technical support. Known for excellent communication and problem-solving skills.",
    },
    {
      name: "Chloe Lee",
      title: "UX/UI Designer",
      bio: "Creates user-friendly interfaces and visual designs.",
    }
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-screen flex justify-center items-center bg-white, flex flex-col gap-12 ">
      <h2 className="text-xl font-bold"> 
      </h2>
      <Card1 quote={quotes[0]}  />
      <Card2 quote={quotes[1]} />
      <Card3 quote={quotes[2]} />

    </div>



  );
};

export default App;