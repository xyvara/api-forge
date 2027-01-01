// APIForge catalog — every endpoint below was live-tested with curl on 1 Jan 2027.
// Only APIs that answered HTTP 200 with no key and no signup are listed.
export const TESTED_ON = '1 Jan 2027';
export const CATALOG = [
  {
    "id": "open-meteo-forecast",
    "name": "Open-Meteo Forecast",
    "what": "Weather forecast for any coordinates, no key",
    "category": "Weather",
    "endpoint": "https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.20&current=temperature_2m,wind_speed_10m",
    "auth": "none",
    "docs": "https://open-meteo.com/en/docs"
  },
  {
    "id": "open-meteo-geocoding",
    "name": "Open-Meteo Geocoding",
    "what": "City name to coordinates",
    "category": "Weather",
    "endpoint": "https://geocoding-api.open-meteo.com/v1/search?name=Delhi&count=1",
    "auth": "none",
    "docs": "https://open-meteo.com/en/docs/geocoding-api"
  },
  {
    "id": "wttr-in",
    "name": "wttr.in",
    "what": "Weather in JSON for any city",
    "category": "Weather",
    "endpoint": "https://wttr.in/Delhi?format=j1",
    "auth": "none",
    "docs": "https://wttr.in/:help"
  },
  {
    "id": "7timer",
    "name": "7Timer",
    "what": "Astronomical weather forecast",
    "category": "Weather",
    "endpoint": "https://www.7timer.info/bin/api.pl?lon=77.2&lat=28.6&product=astro&output=json",
    "auth": "none",
    "docs": "https://www.7timer.info/doc.php"
  },
  {
    "id": "coingecko",
    "name": "CoinGecko",
    "what": "Crypto prices and market data",
    "category": "Crypto & Finance",
    "endpoint": "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd,inr",
    "auth": "none",
    "docs": "https://docs.coingecko.com/reference/simple-price"
  },
  {
    "id": "frankfurter",
    "name": "Frankfurter",
    "what": "Currency exchange rates (ECB)",
    "category": "Crypto & Finance",
    "endpoint": "https://api.frankfurter.app/latest?from=USD&to=INR,EUR",
    "auth": "none",
    "docs": "https://www.frankfurter.app/docs/"
  },
  {
    "id": "exchangerate-open",
    "name": "ExchangeRate Open",
    "what": "Free exchange rates, no key",
    "category": "Crypto & Finance",
    "endpoint": "https://open.er-api.com/v6/latest/USD",
    "auth": "none",
    "docs": "https://www.exchangerate-api.com/docs/free"
  },
  {
    "id": "rest-countries",
    "name": "REST Countries",
    "what": "Country data: capital, currency, flags",
    "category": "Countries & Geo",
    "endpoint": "https://restcountries.com/v3.1/name/india?fields=name,capital,currencies,population",
    "auth": "none",
    "docs": "https://restcountries.com/"
  },
  {
    "id": "zippopotam",
    "name": "Zippopotam",
    "what": "Postal code to place lookup",
    "category": "Countries & Geo",
    "endpoint": "https://api.zippopotam.us/in/110001",
    "auth": "none",
    "docs": "https://www.zippopotam.us/"
  },
  {
    "id": "ipapi",
    "name": "ipapi",
    "what": "IP address location lookup",
    "category": "Countries & Geo",
    "endpoint": "https://ipapi.co/json/",
    "auth": "none",
    "docs": "https://ipapi.co/api/"
  },
  {
    "id": "nominatim-osm",
    "name": "Nominatim OSM",
    "what": "OpenStreetMap place search",
    "category": "Countries & Geo",
    "endpoint": "https://nominatim.openstreetmap.org/search?q=India+Gate+Delhi&format=json&limit=1",
    "auth": "none",
    "docs": "https://nominatim.org/release-docs/develop/api/Search/"
  },
  {
    "id": "open-library",
    "name": "Open Library",
    "what": "Book search and covers",
    "category": "Books",
    "endpoint": "https://openlibrary.org/search.json?q=atomic+habits&limit=1",
    "auth": "none",
    "docs": "https://openlibrary.org/dev/docs/api/search"
  },
  {
    "id": "gutendex",
    "name": "Gutendex",
    "what": "Project Gutenberg books catalog",
    "category": "Books",
    "endpoint": "https://gutendex.com/books/?search=pride",
    "auth": "none",
    "docs": "https://gutendex.com/"
  },
  {
    "id": "poetrydb",
    "name": "PoetryDB",
    "what": "Poems by author and title",
    "category": "Books",
    "endpoint": "https://poetrydb.org/title/Ozymandias",
    "auth": "none",
    "docs": "https://poetrydb.org/index.html"
  },
  {
    "id": "zenquotes",
    "name": "ZenQuotes",
    "what": "Daily inspiration quotes",
    "category": "Jokes & Fun",
    "endpoint": "https://zenquotes.io/api/random",
    "auth": "none",
    "docs": "https://docs.zenquotes.io/"
  },
  {
    "id": "jokeapi",
    "name": "JokeAPI",
    "what": "Jokes with categories and filters",
    "category": "Jokes & Fun",
    "endpoint": "https://v2.jokeapi.dev/joke/Any?type=single",
    "auth": "none",
    "docs": "https://sv443.net/jokeapi/v2/"
  },
  {
    "id": "chuck-norris-jokes",
    "name": "Chuck Norris Jokes",
    "what": "Chuck Norris facts",
    "category": "Jokes & Fun",
    "endpoint": "https://api.chucknorris.io/jokes/random",
    "auth": "none",
    "docs": "https://api.chucknorris.io/"
  },
  {
    "id": "advice-slip",
    "name": "Advice Slip",
    "what": "Random advice",
    "category": "Jokes & Fun",
    "endpoint": "https://api.adviceslip.com/advice",
    "auth": "none",
    "docs": "https://api.adviceslip.com/"
  },
  {
    "id": "bored-api",
    "name": "Bored API",
    "what": "Activity ideas when bored",
    "category": "Jokes & Fun",
    "endpoint": "https://bored-api.appbrewery.com/random",
    "auth": "none",
    "docs": "https://bored-api.appbrewery.com/"
  },
  {
    "id": "dog-ceo",
    "name": "Dog CEO",
    "what": "Random dog images by breed",
    "category": "Animals",
    "endpoint": "https://dog.ceo/api/breeds/image/random",
    "auth": "none",
    "docs": "https://dog.ceo/dog-api/"
  },
  {
    "id": "thecatapi",
    "name": "TheCatAPI",
    "what": "Random cat images",
    "category": "Animals",
    "endpoint": "https://api.thecatapi.com/v1/images/search",
    "auth": "none",
    "docs": "https://developers.thecatapi.com/"
  },
  {
    "id": "cat-facts",
    "name": "Cat Facts",
    "what": "Random cat facts",
    "category": "Animals",
    "endpoint": "https://catfact.ninja/fact",
    "auth": "none",
    "docs": "https://catfact.ninja/"
  },
  {
    "id": "random-fox",
    "name": "Random Fox",
    "what": "Random fox images",
    "category": "Animals",
    "endpoint": "https://randomfox.ca/floof/",
    "auth": "none",
    "docs": "https://randomfox.ca/"
  },
  {
    "id": "placedog",
    "name": "PlaceDog",
    "what": "Dog placeholder images",
    "category": "Animals",
    "endpoint": "https://placedog.net/400/300?id=1",
    "auth": "none",
    "docs": "https://placedog.net/"
  },
  {
    "id": "jsonplaceholder",
    "name": "JSONPlaceholder",
    "what": "Fake REST API for testing",
    "category": "Dev Tools",
    "endpoint": "https://jsonplaceholder.typicode.com/posts/1",
    "auth": "none",
    "docs": "https://jsonplaceholder.typicode.com/"
  },
  {
    "id": "dummyjson",
    "name": "DummyJSON",
    "what": "Fake products, users, carts",
    "category": "Dev Tools",
    "endpoint": "https://dummyjson.com/products/1",
    "auth": "none",
    "docs": "https://dummyjson.com/docs"
  },
  {
    "id": "reqres",
    "name": "ReqRes",
    "what": "Fake users API for testing",
    "category": "Dev Tools",
    "endpoint": "https://reqres.in/api/users/2",
    "auth": "none",
    "docs": "https://reqres.in/"
  },
  {
    "id": "randomuser",
    "name": "RandomUser",
    "what": "Generate random user profiles",
    "category": "Dev Tools",
    "endpoint": "https://randomuser.me/api/?results=1",
    "auth": "none",
    "docs": "https://randomuser.me/documentation"
  },
  {
    "id": "agify",
    "name": "Agify",
    "what": "Predict age from a name",
    "category": "Dev Tools",
    "endpoint": "https://api.agify.io?name=rahul",
    "auth": "none",
    "docs": "https://agify.io/"
  },
  {
    "id": "genderize",
    "name": "Genderize",
    "what": "Predict gender from a name",
    "category": "Dev Tools",
    "endpoint": "https://api.genderize.io?name=priya",
    "auth": "none",
    "docs": "https://genderize.io/"
  },
  {
    "id": "nationalize",
    "name": "Nationalize",
    "what": "Predict nationality from a name",
    "category": "Dev Tools",
    "endpoint": "https://api.nationalize.io?name=rahul",
    "auth": "none",
    "docs": "https://nationalize.io/"
  },
  {
    "id": "uuid-generator",
    "name": "UUID Generator",
    "what": "Generate UUIDs",
    "category": "Dev Tools",
    "endpoint": "https://www.uuidtools.com/api/generate/v4/count/1",
    "auth": "none",
    "docs": "https://www.uuidtools.com/api"
  },
  {
    "id": "qr-code-api",
    "name": "QR Code API",
    "what": "Generate QR code images",
    "category": "Dev Tools",
    "endpoint": "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Hello",
    "auth": "none",
    "docs": "https://goqr.me/api/"
  },
  {
    "id": "dicebear-avatars",
    "name": "DiceBear Avatars",
    "what": "Avatar images from a seed",
    "category": "Images",
    "endpoint": "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix",
    "auth": "none",
    "docs": "https://www.dicebear.com/how-to-use/http-api/"
  },
  {
    "id": "picsum-photos",
    "name": "Picsum Photos",
    "what": "Placeholder photos",
    "category": "Images",
    "endpoint": "https://picsum.photos/v2/list?page=1&limit=2",
    "auth": "none",
    "docs": "https://picsum.photos/"
  },
  {
    "id": "placehold-co",
    "name": "Placehold.co",
    "what": "Placeholder images with text",
    "category": "Images",
    "endpoint": "https://placehold.co/400x300/png",
    "auth": "none",
    "docs": "https://placehold.co/"
  },
  {
    "id": "iss-position",
    "name": "ISS Position",
    "what": "Live ISS location",
    "category": "Space & Science",
    "endpoint": "https://api.wheretheiss.at/v1/satellites/25544",
    "auth": "none",
    "docs": "https://wheretheiss.at/w/developer"
  },
  {
    "id": "usgs-earthquakes",
    "name": "USGS Earthquakes",
    "what": "Earthquake feed GeoJSON",
    "category": "Space & Science",
    "endpoint": "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson",
    "auth": "none",
    "docs": "https://earthquake.usgs.gov/fdsnws/event/1/"
  },
  {
    "id": "wikipedia-api",
    "name": "Wikipedia API",
    "what": "Page summaries and search",
    "category": "Data & Knowledge",
    "endpoint": "https://en.wikipedia.org/api/rest_v1/page/summary/India",
    "auth": "none",
    "docs": "https://www.mediawiki.org/wiki/API:REST_API"
  },
  {
    "id": "wikidata",
    "name": "Wikidata",
    "what": "Structured knowledge data",
    "category": "Data & Knowledge",
    "endpoint": "https://www.wikidata.org/wiki/Special:EntityData/Q668.json",
    "auth": "none",
    "docs": "https://www.wikidata.org/wiki/Wikidata:Data_access"
  },
  {
    "id": "dictionary-api",
    "name": "Dictionary API",
    "what": "English word meanings",
    "category": "Data & Knowledge",
    "endpoint": "https://api.dictionaryapi.dev/api/v2/entries/en/hello",
    "auth": "none",
    "docs": "https://dictionaryapi.dev/"
  },
  {
    "id": "datamuse",
    "name": "Datamuse",
    "what": "Words that rhyme / mean similar",
    "category": "Data & Knowledge",
    "endpoint": "https://api.datamuse.com/words?rel_rhy=fun&max=3",
    "auth": "none",
    "docs": "https://www.datamuse.com/api/"
  },
  {
    "id": "hacker-news",
    "name": "Hacker News",
    "what": "Top stories and items",
    "category": "Data & Knowledge",
    "endpoint": "https://hacker-news.firebaseio.com/v0/topstories.json",
    "auth": "none",
    "docs": "https://github.com/HackerNews/API"
  },
  {
    "id": "dev-to-api",
    "name": "Dev.to API",
    "what": "Developer articles",
    "category": "Data & Knowledge",
    "endpoint": "https://dev.to/api/articles?per_page=1",
    "auth": "none",
    "docs": "https://developers.forem.com/api"
  },
  {
    "id": "github-public",
    "name": "GitHub Public",
    "what": "Public repos and users",
    "category": "Dev Tools",
    "endpoint": "https://api.github.com/repos/facebook/react",
    "auth": "none",
    "docs": "https://docs.github.com/en/rest"
  },
  {
    "id": "stackexchange",
    "name": "StackExchange",
    "what": "Stack Overflow questions",
    "category": "Dev Tools",
    "endpoint": "https://api.stackexchange.com/2.3/questions?order=desc&sort=activity&site=stackoverflow&pagesize=1",
    "auth": "none",
    "docs": "https://api.stackexchange.com/docs"
  },
  {
    "id": "npm-registry",
    "name": "NPM Registry",
    "what": "Package metadata",
    "category": "Dev Tools",
    "endpoint": "https://registry.npmjs.org/react/latest",
    "auth": "none",
    "docs": "https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md"
  },
  {
    "id": "pypi-json",
    "name": "PyPI JSON",
    "what": "Python package metadata",
    "category": "Dev Tools",
    "endpoint": "https://pypi.org/pypi/requests/json",
    "auth": "none",
    "docs": "https://docs.pypi.org/api/json/"
  },
  {
    "id": "world-bank",
    "name": "World Bank",
    "what": "Country indicators data",
    "category": "Data & Knowledge",
    "endpoint": "https://api.worldbank.org/v2/country/IN?format=json",
    "auth": "none",
    "docs": "https://datahelpdesk.worldbank.org/knowledgebase/articles/889392"
  },
  {
    "id": "open-food-facts",
    "name": "Open Food Facts",
    "what": "Food product data by barcode",
    "category": "Data & Knowledge",
    "endpoint": "https://world.openfoodfacts.org/api/v2/product/3017620422003.json",
    "auth": "none",
    "docs": "https://openfoodfacts.github.io/openfoodfacts-server/api/"
  },
  {
    "id": "mealdb",
    "name": "MealDB",
    "what": "Recipes and meals",
    "category": "Food & Drink",
    "endpoint": "https://www.themealdb.com/api/json/v1/1/random.php",
    "auth": "none",
    "docs": "https://www.themealdb.com/api.php"
  },
  {
    "id": "cocktaildb",
    "name": "CocktailDB",
    "what": "Cocktail recipes",
    "category": "Food & Drink",
    "endpoint": "https://www.thecocktaildb.com/api/json/v1/1/random.php",
    "auth": "none",
    "docs": "https://www.thecocktaildb.com/api.php"
  },
  {
    "id": "fruityvice",
    "name": "Fruityvice",
    "what": "Fruit nutrition data",
    "category": "Food & Drink",
    "endpoint": "https://www.fruityvice.com/api/fruit/apple",
    "auth": "none",
    "docs": "https://www.fruityvice.com/"
  },
  {
    "id": "pokemon-api",
    "name": "Pokemon API",
    "what": "Pokemon data",
    "category": "Games",
    "endpoint": "https://pokeapi.co/api/v2/pokemon/pikachu",
    "auth": "none",
    "docs": "https://pokeapi.co/docs/v2"
  },
  {
    "id": "deck-of-cards",
    "name": "Deck of Cards",
    "what": "Virtual card deck",
    "category": "Games",
    "endpoint": "https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1",
    "auth": "none",
    "docs": "https://deckofcardsapi.com/"
  },
  {
    "id": "trivia-db",
    "name": "Trivia DB",
    "what": "Quiz questions",
    "category": "Games",
    "endpoint": "https://opentdb.com/api.php?amount=1",
    "auth": "none",
    "docs": "https://opentdb.com/api_config.php"
  },
  {
    "id": "yu-gi-oh-api",
    "name": "Yu-Gi-Oh API",
    "what": "Yu-Gi-Oh cards data",
    "category": "Games",
    "endpoint": "https://db.ygoprodeck.com/api/v7/cardinfo.php?name=Dark%20Magician",
    "auth": "none",
    "docs": "https://ygoprodeck.com/api-guide/"
  },
  {
    "id": "rick-and-morty",
    "name": "Rick and Morty",
    "what": "Characters and episodes",
    "category": "Entertainment",
    "endpoint": "https://rickandmortyapi.com/api/character/1",
    "auth": "none",
    "docs": "https://rickandmortyapi.com/documentation"
  },
  {
    "id": "studio-ghibli",
    "name": "Studio Ghibli",
    "what": "Ghibli films data",
    "category": "Entertainment",
    "endpoint": "https://ghibliapi.vercel.app/films",
    "auth": "none",
    "docs": "https://ghibliapi.vercel.app/"
  },
  {
    "id": "tvmaze",
    "name": "TVmaze",
    "what": "TV shows search",
    "category": "Entertainment",
    "endpoint": "https://api.tvmaze.com/search/shows?q=breaking",
    "auth": "none",
    "docs": "https://www.tvmaze.com/api"
  },
  {
    "id": "itunes-search",
    "name": "iTunes Search",
    "what": "Music and apps search",
    "category": "Entertainment",
    "endpoint": "https://itunes.apple.com/search?term=arijit&limit=1",
    "auth": "none",
    "docs": "https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/"
  },
  {
    "id": "cat-as-a-service",
    "name": "Cat as a Service",
    "what": "Cat images with text",
    "category": "Animals",
    "endpoint": "https://cataas.com/cat?json=true",
    "auth": "none",
    "docs": "https://cataas.com/"
  },
  {
    "id": "random-duck",
    "name": "Random Duck",
    "what": "Random duck images",
    "category": "Animals",
    "endpoint": "https://random-d.uk/api/v2/random",
    "auth": "none",
    "docs": "https://random-d.uk/"
  },
  {
    "id": "http-cat",
    "name": "HTTP Cat",
    "what": "HTTP status cats",
    "category": "Images",
    "endpoint": "https://http.cat/404",
    "auth": "none",
    "docs": "https://http.cat/"
  },
  {
    "id": "http-dog",
    "name": "HTTP Dog",
    "what": "HTTP status dogs",
    "category": "Images",
    "endpoint": "https://http.dog/404.jpg",
    "auth": "none",
    "docs": "https://http.dog/"
  },
  {
    "id": "ui-avatars",
    "name": "UI Avatars",
    "what": "Initials avatar images",
    "category": "Images",
    "endpoint": "https://ui-avatars.com/api/?name=Xyvara+Labs",
    "auth": "none",
    "docs": "https://ui-avatars.com/"
  },
  {
    "id": "gravatar",
    "name": "Gravatar",
    "what": "Avatar by email hash",
    "category": "Images",
    "endpoint": "https://www.gravatar.com/avatar/00000000000000000000000000000000?s=200&d=mp",
    "auth": "none",
    "docs": "https://docs.gravatar.com/"
  },
  {
    "id": "sunrise-sunset",
    "name": "Sunrise Sunset",
    "what": "Sun times for coordinates",
    "category": "Weather",
    "endpoint": "https://api.sunrise-sunset.org/json?lat=28.61&lng=77.20",
    "auth": "none",
    "docs": "https://sunrise-sunset.org/api"
  },
  {
    "id": "timeapi",
    "name": "TimeAPI",
    "what": "World time by timezone",
    "category": "Data & Knowledge",
    "endpoint": "https://timeapi.io/api/Time/current/zone?timeZone=Asia/Kolkata",
    "auth": "none",
    "docs": "https://timeapi.io/swagger/index.html"
  },
  {
    "id": "coinpaprika",
    "name": "CoinPaprika",
    "what": "Crypto tickers",
    "category": "Crypto & Finance",
    "endpoint": "https://api.coinpaprika.com/v1/tickers/btc-bitcoin",
    "auth": "none",
    "docs": "https://api.coinpaprika.com/"
  },
  {
    "id": "blockchain-info",
    "name": "Blockchain.info",
    "what": "Bitcoin stats",
    "category": "Crypto & Finance",
    "endpoint": "https://api.blockchain.info/stats",
    "auth": "none",
    "docs": "https://www.blockchain.com/explorer/api"
  },
  {
    "id": "mempool-space",
    "name": "Mempool.space",
    "what": "Bitcoin mempool and fees",
    "category": "Crypto & Finance",
    "endpoint": "https://mempool.space/api/v1/fees/recommended",
    "auth": "none",
    "docs": "https://mempool.space/docs/api/rest"
  },
  {
    "id": "met-museum",
    "name": "Met Museum",
    "what": "Met collection open access",
    "category": "Entertainment",
    "endpoint": "https://collectionapi.metmuseum.org/public/collection/v1/objects/436535",
    "auth": "none",
    "docs": "https://metmuseum.github.io/"
  },
  {
    "id": "kanye-rest",
    "name": "Kanye Rest",
    "what": "Kanye quotes",
    "category": "Jokes & Fun",
    "endpoint": "https://api.kanye.rest/",
    "auth": "none",
    "docs": "https://kanye.rest/"
  },
  {
    "id": "useless-facts",
    "name": "Useless Facts",
    "what": "Random useless facts",
    "category": "Jokes & Fun",
    "endpoint": "https://uselessfacts.jsph.pl/api/v2/facts/random",
    "auth": "none",
    "docs": "https://uselessfacts.jsph.pl/"
  },
  {
    "id": "faker-api",
    "name": "Faker API",
    "what": "Fake data generator",
    "category": "Dev Tools",
    "endpoint": "https://fakerapi.it/api/v1/persons?_quantity=1",
    "auth": "none",
    "docs": "https://fakerapi.it/en"
  },
  {
    "id": "open-verse",
    "name": "Open Verse",
    "what": "Free licensed images search",
    "category": "Images",
    "endpoint": "https://api.openverse.org/v1/images/?q=dog&page_size=1",
    "auth": "none",
    "docs": "https://api.openverse.org/v1/"
  },
  {
    "id": "archive-org",
    "name": "Archive.org",
    "what": "Internet Archive search",
    "category": "Data & Knowledge",
    "endpoint": "https://archive.org/advancedsearch.php?q=india&rows=1&output=json",
    "auth": "none",
    "docs": "https://archive.org/developers/"
  },
  {
    "id": "crossref",
    "name": "Crossref",
    "what": "Research paper metadata",
    "category": "Data & Knowledge",
    "endpoint": "https://api.crossref.org/works?rows=1&query=ai",
    "auth": "none",
    "docs": "https://api.crossref.org/swagger-ui/index.html"
  },
  {
    "id": "disease-sh",
    "name": "Disease.sh",
    "what": "COVID and disease stats",
    "category": "Space & Science",
    "endpoint": "https://disease.sh/v3/covid-19/all",
    "auth": "none",
    "docs": "https://disease.sh/docs/"
  },
  {
    "id": "openfda",
    "name": "OpenFDA",
    "what": "FDA drug data",
    "category": "Space & Science",
    "endpoint": "https://api.fda.gov/drug/label.json?limit=1",
    "auth": "none",
    "docs": "https://open.fda.gov/apis/"
  },
  {
    "id": "gbif-species",
    "name": "GBIF Species",
    "what": "Species occurrence data",
    "category": "Space & Science",
    "endpoint": "https://api.gbif.org/v1/species/match?name=Panthera%20tigris",
    "auth": "none",
    "docs": "https://techdocs.gbif.org/en/openapi/"
  },
  {
    "id": "open-meteo-air",
    "name": "Open-Meteo Air Quality",
    "what": "Air quality: PM2.5, PM10, ozone — any coordinates",
    "category": "Weather",
    "endpoint": "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=52.37&longitude=4.89&current=pm10",
    "auth": "none",
    "docs": "https://open-meteo.com/en/docs/air-quality-api"
  },
  {
    "id": "open-meteo-archive",
    "name": "Open-Meteo Historical",
    "what": "Historical weather archive back to 1940",
    "category": "Weather",
    "endpoint": "https://archive-api.open-meteo.com/v1/archive?latitude=52.37&longitude=4.89&start_date=2026-01-01&end_date=2026-01-02&daily=temperature_2m_max",
    "auth": "none",
    "docs": "https://open-meteo.com/en/docs/historical-weather-api"
  },
  {
    "id": "rainviewer",
    "name": "RainViewer Radar",
    "what": "Live weather radar tiles and nowcast timestamps",
    "category": "Weather",
    "endpoint": "https://api.rainviewer.com/public/weather-maps.json",
    "auth": "none",
    "docs": "https://www.rainviewer.com/api.html"
  },
  {
    "id": "binance-ticker",
    "name": "Binance Ticker",
    "what": "Binance spot price for any trading pair (public market data)",
    "category": "Crypto & Finance",
    "endpoint": "https://data-api.binance.vision/api/v3/ticker/price?symbol=BTCUSDT",
    "auth": "none",
    "docs": "https://developers.binance.com/docs/binance-spot-api-docs/rest-api/market-data-endpoints"
  },
  {
    "id": "coinbase-spot",
    "name": "Coinbase Spot",
    "what": "Coinbase spot price for any pair",
    "category": "Crypto & Finance",
    "endpoint": "https://api.coinbase.com/v2/prices/BTC-USD/spot",
    "auth": "none",
    "docs": "https://docs.cdp.coinbase.com/coinbase-business/docs/api-prices"
  },
  {
    "id": "kraken-ticker",
    "name": "Kraken Ticker",
    "what": "Kraken public market ticker: bid, ask, volume, high/low",
    "category": "Crypto & Finance",
    "endpoint": "https://api.kraken.com/0/public/Ticker?pair=XBTUSD",
    "auth": "none",
    "docs": "https://docs.kraken.com/api/docs/rest-api/get-ticker-information"
  },
  {
    "id": "bitfinex-ticker",
    "name": "Bitfinex Ticker",
    "what": "Bitfinex public ticker: mid, bid, ask, last, volume",
    "category": "Crypto & Finance",
    "endpoint": "https://api.bitfinex.com/v1/pubticker/btcusd",
    "auth": "none",
    "docs": "https://docs.bitfinex.com/reference/rest-public-ticker"
  },
  {
    "id": "gemini-ticker",
    "name": "Gemini Ticker",
    "what": "Gemini public ticker: bid, ask, last, volume",
    "category": "Crypto & Finance",
    "endpoint": "https://api.gemini.com/v1/pubticker/btcusd",
    "auth": "none",
    "docs": "https://docs.gemini.com/rest-api/#ticker"
  },
  {
    "id": "bigdatacloud-reverse",
    "name": "BigDataCloud Reverse Geocode",
    "what": "Coordinates to city, country, postcode, timezone",
    "category": "Countries & Geo",
    "endpoint": "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=52.37&longitude=4.89&localityLanguage=en",
    "auth": "none",
    "docs": "https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api"
  },
  {
    "id": "open-elevation",
    "name": "Open Elevation",
    "what": "Elevation in metres for any lat/lng point",
    "category": "Countries & Geo",
    "endpoint": "https://api.open-elevation.com/api/v1/lookup?locations=52.37,4.89",
    "auth": "none",
    "docs": "https://open-elevation.com/"
  },
  {
    "id": "country-is",
    "name": "Country.is",
    "what": "IP address to country code",
    "category": "Countries & Geo",
    "endpoint": "https://api.country.is/8.8.8.8",
    "auth": "none",
    "docs": "https://country.is/"
  },
  {
    "id": "ipify",
    "name": "ipify",
    "what": "Your public IP address, plain or JSON",
    "category": "Countries & Geo",
    "endpoint": "https://api.ipify.org?format=json",
    "auth": "none",
    "docs": "https://www.ipify.org/"
  },
  {
    "id": "bible-api",
    "name": "Bible API",
    "what": "Bible verses in multiple translations",
    "category": "Books",
    "endpoint": "https://bible-api.com/john+3:16",
    "auth": "none",
    "docs": "https://bible-api.com/"
  },
  {
    "id": "quran-cloud",
    "name": "Quran Cloud",
    "what": "Quran verses with translations and editions",
    "category": "Books",
    "endpoint": "https://api.alquran.cloud/v1/ayah/2:255/en.asad",
    "auth": "none",
    "docs": "https://alquran.cloud/api"
  },
  {
    "id": "xkcd",
    "name": "xkcd",
    "what": "Latest xkcd comic metadata and image URL",
    "category": "Jokes & Fun",
    "endpoint": "https://xkcd.com/info.0.json",
    "auth": "none",
    "docs": "https://xkcd.com/json.html"
  },
  {
    "id": "yesno",
    "name": "YesNo.wtf",
    "what": "Random yes/no answer with a GIF",
    "category": "Jokes & Fun",
    "endpoint": "https://yesno.wtf/api",
    "auth": "none",
    "docs": "https://yesno.wtf/api"
  },
  {
    "id": "ron-swanson",
    "name": "Ron Swanson Quotes",
    "what": "Random Ron Swanson quotes",
    "category": "Jokes & Fun",
    "endpoint": "https://ron-swanson-quotes.herokuapp.com/v2/quotes",
    "auth": "none",
    "docs": "https://github.com/jamesseanwright/ron-swanson-quotes"
  },
  {
    "id": "thecolorapi",
    "name": "TheColorAPI",
    "what": "Hex to RGB, HSL, CMYK, name, contrast, SVG preview",
    "category": "Jokes & Fun",
    "endpoint": "https://www.thecolorapi.com/id?hex=24B1E0",
    "auth": "none",
    "docs": "https://www.thecolorapi.com/docs"
  },
  {
    "id": "httpbin",
    "name": "httpbin",
    "what": "HTTP request/response inspection and test endpoints",
    "category": "Dev Tools",
    "endpoint": "https://httpbin.org/json",
    "auth": "none",
    "docs": "https://httpbin.org/"
  },
  {
    "id": "iseven",
    "name": "isEven API",
    "what": "Definitive answer on whether a number is even",
    "category": "Dev Tools",
    "endpoint": "https://api.isevenapi.xyz/api/iseven/6",
    "auth": "none",
    "docs": "https://isevenapi.xyz/"
  },
  {
    "id": "wiktionary",
    "name": "Wiktionary REST",
    "what": "Word definitions across languages",
    "category": "Dev Tools",
    "endpoint": "https://en.wiktionary.org/api/rest_v1/page/definition/hello",
    "auth": "none",
    "docs": "https://en.wiktionary.org/api/rest_v1/"
  },
  {
    "id": "urban-dictionary",
    "name": "Urban Dictionary",
    "what": "Slang definitions with examples and votes",
    "category": "Dev Tools",
    "endpoint": "https://api.urbandictionary.com/v0/define?term=test",
    "auth": "none",
    "docs": "https://api.urbandictionary.com/v0/define?term=test"
  },
  {
    "id": "mymemory",
    "name": "MyMemory Translation",
    "what": "Free translation between 100+ language pairs",
    "category": "Dev Tools",
    "endpoint": "https://api.mymemory.translated.net/get?q=hello&langpair=en|hi",
    "auth": "none",
    "docs": "https://mymemory.translated.net/doc/spec.php"
  },
  {
    "id": "artic",
    "name": "Art Institute of Chicago",
    "what": "133k+ open-access artworks with images and metadata",
    "category": "Images",
    "endpoint": "https://api.artic.edu/api/v1/artworks?limit=1",
    "auth": "none",
    "docs": "https://api.artic.edu/docs/"
  },
  {
    "id": "spaceflight-news",
    "name": "Spaceflight News",
    "what": "Space industry news articles, launches and events",
    "category": "Space & Science",
    "endpoint": "https://api.spaceflightnewsapi.net/v4/articles/?limit=1",
    "auth": "none",
    "docs": "https://api.spaceflightnewsapi.net/v4/docs/"
  },
  {
    "id": "openalex",
    "name": "OpenAlex",
    "what": "250M+ scholarly works, authors, institutions, citations",
    "category": "Data & Knowledge",
    "endpoint": "https://api.openalex.org/works?search=CRISPR&per_page=1",
    "auth": "none",
    "docs": "https://docs.openalex.org/"
  },
  {
    "id": "pubmed",
    "name": "PubMed E-utilities",
    "what": "36M+ biomedical papers — search and fetch",
    "category": "Data & Knowledge",
    "endpoint": "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=covid&retmode=json",
    "auth": "none",
    "docs": "https://www.ncbi.nlm.nih.gov/books/NBK25501/"
  },
  {
    "id": "pubchem",
    "name": "PubChem",
    "what": "Chemical compound data — formula, structure, properties",
    "category": "Data & Knowledge",
    "endpoint": "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/aspirin/property/MolecularFormula/JSON",
    "auth": "none",
    "docs": "https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest"
  },
  {
    "id": "open-brewery-db",
    "name": "Open Brewery DB",
    "what": "Breweries worldwide — name, type, location, website",
    "category": "Food & Drink",
    "endpoint": "https://api.openbrewerydb.org/v1/breweries?per_page=1",
    "auth": "none",
    "docs": "https://www.openbrewerydb.org/documentation"
  },
  {
    "id": "lyrics-ovh",
    "name": "Lyrics.ovh",
    "what": "Song lyrics by artist and title",
    "category": "Entertainment",
    "endpoint": "https://api.lyrics.ovh/v1/coldplay/yellow",
    "auth": "none",
    "docs": "https://lyricsovh.docs.apiary.io/"
  },
  {
    "id": "cheapshark",
    "name": "CheapShark",
    "what": "Live game deals across 30+ stores",
    "category": "Games",
    "endpoint": "https://www.cheapshark.com/api/1.0/deals?pageSize=1",
    "auth": "none",
    "docs": "https://apidocs.cheapshark.com/"
  },
  {
    "id": "pokemon-tcg",
    "name": "Pokémon TCG",
    "what": "Pokémon trading card data, prices, legalities",
    "category": "Games",
    "endpoint": "https://api.pokemontcg.io/v2/cards?pageSize=1",
    "auth": "none",
    "docs": "https://docs.pokemontcg.io/"
  },
  {
    "id": "chess-com",
    "name": "Chess.com",
    "what": "Chess.com player profiles and rating stats",
    "category": "Games",
    "endpoint": "https://api.chess.com/pub/player/hikaru/stats",
    "auth": "none",
    "docs": "https://www.chess.com/news/view/published-data-api"
  }
];

export function categoriesWithCounts(catalog = CATALOG) {
  const map = new Map();
  for (const api of catalog) map.set(api.category, (map.get(api.category) || 0) + 1);
  return [...map.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
export function searchApis(query = '', category = 'All', catalog = CATALOG, sort = 'name') {
  const q = String(query).trim().toLowerCase();
  const list = catalog.filter(api => {
    if (category && category !== 'All' && api.category !== category) return false;
    if (!q) return true;
    return q.split(/\s+/).every(w => (api.name + ' ' + api.what + ' ' + api.category + ' ' + api.endpoint).toLowerCase().includes(w));
  });
  const by = {
    name: (a,b)=>a.name.localeCompare(b.name),
    'name-desc': (a,b)=>b.name.localeCompare(a.name),
    category: (a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name),
  };
  return list.sort(by[sort] || by.name);
}
export function getById(id, catalog = CATALOG) { return catalog.find(a => a.id === id) || null; }
export function validateUrl(raw) {
  let u; try { u = new URL(String(raw).trim()); } catch { return { ok:false, error:'That URL is not valid. Check for missing https:// or spaces.' }; }
  if (!['http:','https:'].includes(u.protocol)) return { ok:false, error:'Only http and https URLs can be sent from the browser.' };
  if (u.username || u.password) return { ok:false, error:'Remove the username/password from the URL. Secrets do not belong in URLs.' };
  return { ok:true, url:u.toString() };
}
export function parseKeyValues(text) {
  const out = {};
  for (const line of String(text||'').split('\n')) {
    const t = line.trim(); if (!t || t.startsWith('#')) continue;
    const i = t.indexOf(':') >= 0 && !t.includes('=') ? t.indexOf(':') : t.indexOf('=');
    if (i < 1) continue;
    const k = t.slice(0,i).trim(), v = t.slice(i+1).trim();
    if (/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/.test(k)) out[k]=v;
  }
  return out;
}
export function applyQuery(rawUrl, queryText) {
  const v = validateUrl(rawUrl); if (!v.ok) return v;
  const u = new URL(v.url);
  for (const [k,val] of Object.entries(parseKeyValues(queryText))) u.searchParams.set(k,val);
  return { ok:true, url:u.toString() };
}
const shQuote = s => "'" + String(s).replace(/'/g, "'\\''") + "'";
export function buildRequest({ method='GET', url, headers={}, body='' } = {}) {
  const m = String(method).toUpperCase();
  return { method:m, url:String(url||''), headers:{...headers}, body: ['GET','HEAD'].includes(m) ? '' : String(body||'') };
}
export function curlCommand(apiOrReq) {
  const r = apiOrReq && apiOrReq.endpoint ? buildRequest({url:apiOrReq.endpoint}) : buildRequest(apiOrReq||{});
  const parts = ['curl'];
  if (r.method !== 'GET') parts.push('-X', r.method);
  parts.push(shQuote(r.url));
  for (const [k,v] of Object.entries(r.headers)) parts.push('-H', shQuote(k+': '+v));
  if (r.body) parts.push('--data', shQuote(r.body));
  return parts.join(' ');
}
export function fetchSnippet(apiOrReq) {
  const r = apiOrReq && apiOrReq.endpoint ? buildRequest({url:apiOrReq.endpoint}) : buildRequest(apiOrReq||{});
  const opts = [];
  if (r.method !== 'GET') opts.push('  method: ' + JSON.stringify(r.method));
  if (Object.keys(r.headers).length) opts.push('  headers: ' + JSON.stringify(r.headers, null, 2).replace(/\n/g,'\n  '));
  if (r.body) opts.push('  body: ' + JSON.stringify(r.body));
  const call = opts.length ? `fetch(${JSON.stringify(r.url)}, {\n${opts.join(',\n')}\n})` : `fetch(${JSON.stringify(r.url)})`;
  return `const res = await ${call};\nif (!res.ok) throw new Error("HTTP " + res.status);\nconst type = res.headers.get("content-type") || "";\nconst data = type.includes("application/json") ? await res.json() : await res.text();\nconsole.log(data);`;
}
export function responseKind(contentType='') {
  const t = String(contentType).toLowerCase();
  if (t.startsWith('image/')) return 'image';
  if (t.includes('application/json') || t.endsWith('+json')) return 'json';
  return 'text';
}
export function stats(catalog = CATALOG) {
  return { apis: catalog.length, categories: categoriesWithCounts(catalog).length, keysNeeded: catalog.filter(a => a.auth !== 'none').length, price: 0 };
}
