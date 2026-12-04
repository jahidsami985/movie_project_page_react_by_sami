function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IMDB_Logo_2016.svg/2560px-IMDB_Logo_2016.svg.png" alt="Logo" />
            </div>

            <div>
                <a href="/">Home</a>
                <a href="/movies">Movies</a>
                <a href="/tv-shows">TV Shows</a>
                <a href="/about">About</a>
            </div>

           <div className="navbar-search">
                <input type="text" placeholder="Search..." />
                <button>Search</button>
            </div>

            <div className="navbar-user">
                <a href="/profile">Profile</a>
            </div>
            <div>
                <h1>Welcome to the Movie MOVIEMAX PAGE</h1>
                <p>home to all movies and tv shows </p>
            </div>
        </nav>
    );
}

export default Navbar;
