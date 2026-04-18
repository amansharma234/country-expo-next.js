export default function CountryDetail({ country }) {
  return (
    <div style={{
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  alignItems:'center',
  gap: '20px',
  marginTop: '20px',
  flexDirection: 'column'
}}>
      <h1>{country.name}</h1>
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
      
      <p>Capital: {country.capital}</p>
      
      <p>Region: {country.region}</p>
      
      <p>Population: {country.population.toLocaleString('en-US')}</p>
    </div>
  );
}

export async function getServerSideProps({ params }) {
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${params.code}`);
  const data = await res.json();
  const c = data[0];

  const country = {
    name: c.name.common,
    capital: c.capital?.[0] || 'N/A',
    flag: c.flags.png,
    population: c.population,
    region: c.region,
    code: c.cca3,
  };

  return {
    props: { country }
  };
}