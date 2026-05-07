import Card from "./components/BlodPost";
import ai from "./assets/image.png";

const App = () => {
  const datas = [
    {
      id: 1,
      title: "Neural Link 2.0",
      description: "Bio-Tech Interface",
      content:
        "Exploring the 2030 shift toward direct neural-to-cloud interfaces for instantaneous skill learning.",
      image: ai,
    },
    {
      id: 2,
      title: "Quantum Ethics",
      description: "ML Governance",
      content:
        "How decentralized autonomous agents are managing global energy grids using predictive ML models.",
      image: ai,
    },
  ];

  return (
    <>
      <h1>MS Blog</h1>
      <div className="blog">
        {datas.map((data) => (
          <Card
            key={data.id}
            image={data.image}
            title={data.title}
            description={data.description}
            content={data.content}
          />
        ))}
      </div>
    </>
  );
};

export default App;

// import Card from "./components/BlodPost";
// import ai from "./assets/image.png";

// const App = () => {
//   let name = "ms";
//   return (
//     <>
//       <h1>Hello World!!</h1>
//       <p>Hello {name}</p>

//       <div className="blog">
//         <Card
//           image={ai}
//           title={"Neural Link 2.0"}
//           description={"Bio-Tech Interface"}
//           content={
//             "Exploring the 2030 shift toward direct neural-to-cloud interfaces for instantaneous skill learning."
//           }
//         />
//         <Card
//           image={ai}
//           title={"Neural Link 2.0"}
//           description={"Bio-Tech Interface"}
//           content={
//             "Exploring the 2030 shift toward direct neural-to-cloud interfaces for instantaneous skill learning."
//           }
//         />
//         <Card
//           image={ai}
//           title={"Neural Link 2.0"}
//           description={"Bio-Tech Interface"}
//           content={
//             "Exploring the 2030 shift toward direct neural-to-cloud interfaces for instantaneous skill learning."
//           }
//         />
//         <Card
//           image={ai}
//           title={"Neural Link 2.0"}
//           description={"Bio-Tech Interface"}
//           content={
//             "Exploring the 2030 shift toward direct neural-to-cloud interfaces for instantaneous skill learning."
//           }
//         />
//       </div>
//     </>
//   );
// };

// export default App;
