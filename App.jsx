import Chou from './assets/img/chou.jpg';
import Alucard from './assets/img/alucard.jpg';
import Gusion from './assets/img/gusion.jpg';
import Lunox from './assets/img/lunox.jpg';
import Masha from './assets/img/masha.jpg';
import Vexana from './assets/img/vexana.jpg';

function Gambar({ name, title }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: '#1e1e1e', 
        borderRadius: 10,
        border: '2px solid #fff', 
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.6)',
        overflow: 'hidden',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        cursor: 'pointer'
      }}
      onMouseOver={e => {
        e.currentTarget.style.transform = 'scale(1.03)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.9)';
        e.currentTarget.style.borderColor = 'rgba(255, 136, 0, 1)'; 
      }}
      onMouseOut={e => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.6)';
        e.currentTarget.style.borderColor = '#fff';
      }}
    >
      <img
        src={name}
        alt={title}
        style={{
          width: '100%',
          height: 250,
          objectFit: 'cover',
        }}
      />
      <h3
        style={{
          margin: '10px 0 15px',
          fontSize: 18,
          color: '#fff', 
        }}
      >
        {title}
      </h3>
    </div>
  );
}

function App() {
  const heroes = [
    { name: Chou, title: 'Chou' },
    { name: Alucard, title: 'Alucard' },
    { name: Gusion, title: 'Gusion' },
    { name: Lunox, title: 'Lunox' },
    { name: Masha, title: 'Masha' },
    { name: Vexana, title: 'Vexana' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#000', 
        fontFamily: 'sans-serif',
        padding: 20
      }}
    >
      <h1 style={{ marginBottom: 30, letterSpacing: 2, color: '#fff' }}>GALERI HERO</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 25,
          maxWidth: 1000,
          width: '100%',
        }}
      >
        {heroes.map((hero, index) => (
          <Gambar key={index} name={hero.name} title={hero.title} />
        ))}
      </div>
    </div>
  );
}

export default App;








// function App() {
//   const products = [
//     { id: 1, name: 'Laptop', price:'1000000'},
//     { id: 2, name: 'Mouse', price:'150000'},
//     { id: 3, name: 'Keyboard', price:'200000'}
//   ]
//   return (
//     <>
//     <h1 className="">Belajar looping</h1>
//     <h3>Daftar barang</h3>
//     <hr />
//     <table className="table border">
//       <thead>
//       <tr className="bg-dark text-light"> 
//         <td>No</td>
//         <td>Name</td>
//         <td>Price</td>
//       </tr>
//       </thead>
//     <tbody>
//       {products.map(products => (
//         <tr key={products.id}> 
//         <td>{products.id}</td>
//         <td>{products.name}</td>
//         <td>{products.price}</td>
//       </tr>
//         ))}
//     </tbody>
//     </table>
//     </>
//   )
// }


// export default App