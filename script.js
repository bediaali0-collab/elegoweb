body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f8f8f8;
}

header {
  display: flex;
  justify-content: space-between;
  padding: 20px;
  background: black;
  color: white;
}

nav a {
  margin-left: 15px;
  color: white;
  text-decoration: none;
}

.hero {
  height: 300px;
  background: url('https://via.placeholder.com/1200x300') center/cover;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-blend-mode: darken;
  background-color: rgba(0,0,0,0.5);
}

.products {
  padding: 40px;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  padding: 15px;
  border-radius: 10px;
}

.card img {
  width: 100%;
}

button {
  padding: 10px;
  border: none;
  background: black;
  color: white;
  cursor: pointer;
}

.checkout {
  padding: 40px;
  background: #eee;
}

form {
  display: flex;
  flex-direction: column;
  max-width: 400px;
  margin: auto;
}

form input, form select {
  margin-bottom: 10px;
  padding: 10px;
}