const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'index.html');
const templateHtml = fs.readFileSync(indexFile, 'utf8');

const cities = [
    { slug: 'aguas-claras', name: 'Águas Claras' },
    { slug: 'taguatinga', name: 'Taguatinga' },
    { slug: 'guara', name: 'Guará' },
    { slug: 'plano-piloto', name: 'Plano Piloto' },
    { slug: 'lago-sul', name: 'Lago Sul' },
    { slug: 'lago-norte', name: 'Lago Norte' },
    { slug: 'sudoeste', name: 'Sudoeste' },
    { slug: 'sobradinho', name: 'Sobradinho' }
];

console.log('🚀 Iniciando geração de páginas satélites de conversão rápida...');

cities.forEach(city => {
    let cityHtml = templateHtml;
    
    // SEO Titles and Meta
    cityHtml = cityHtml.replace(
        /<title>.*?<\/title>/, 
        `<title>Torres Desentupidora em ${city.name} | Chegamos em 30 min</title>`
    );
    
    cityHtml = cityHtml.replace(
        /Desentupidora 24 horas em Brasília \(DF\)/, 
        `Desentupidora 24 horas em ${city.name} (DF)`
    );

    cityHtml = cityHtml.replace(
        /desentupidora df, desentupidora brasília/, 
        `desentupidora ${city.name.toLowerCase()}, desentupidora em ${city.name.toLowerCase()}`
    );

    // Hero Text Changes
    cityHtml = cityHtml.replace(
        /Plantão 24 Horas - DF e Entorno/, 
        `Plantão 24 Horas em ${city.name}`
    );

    cityHtml = cityHtml.replace(
        /Entupiu\? Resolvemos rápido e sem quebrar nada\./, 
        `Entupiu em ${city.name}? Resolvemos rápido e sem quebrar nada.`
    );

    const outputPath = path.join(__dirname, `${city.slug}.html`);
    fs.writeFileSync(outputPath, cityHtml, 'utf8');
    
    console.log(`✅ Página atualizada com foco em vendas diretas: ${city.slug}.html`);
});

console.log('🎉 Todas as páginas de cidades foram reconstruídas para conversão agressiva!');
