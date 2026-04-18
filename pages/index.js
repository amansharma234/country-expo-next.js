
import Link from "next/link";
import { useState } from "react";


export default function Home({ countries }) {

  const [text, setText] = useState('');

  const filtered = text === '' ? [] : countries.filter((country) => country.name.toLowerCase().includes(text.toLowerCase()));
  return (
    <div className="text-center mt-40">
      <h1>Country Explorer</h1>
      <p>Total countries: {filtered.length}</p>

      <div>

        <input className="bg-amber-50 m-12 w-50 text-black" value={text} type="text" placeholder="Search Country" onChange={(e) => setText(e.target.value)}/>

      </div>

      <div style={{
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '20px',
  marginTop: '20px'
}}>
  {filtered.map((country) => (
    <Link href={`/country/${country.code}`} key={country.code}>
      <img 
        src={country.flag} 
        alt={country.name} 
        width={120}
        style={{
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}
      />
    </Link>
  ))}
</div>
    </div>
  );
}

export async function getServerSideProps() {
  const res = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,cca3');
  const data = await res.json();

  const countries = data.map((country) => ({
    name: country.name.common,
    capital: country.capital?.[0] || 'N/A',
    flag: country.flags.png,
    population: country.population,
    region: country.region,
    code: country.cca3,
  }));

  return {
    props: {
      countries
    }
  };
}