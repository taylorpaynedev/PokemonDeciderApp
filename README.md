# This Branch is a stepping stone onto which great trainers will plan their attacks
There will be bountiful battles won and plentiful pokemon slain as a result of 
the work me and my men are doing. We charged into the battle against strategy 
and besiege the ignorance of all the trainers who do not know the optimal 
choice to make. For we will make it for them! 

### Specifications

* **Name** :        bestDisplay
* **Builds off** :  1.0.3
* **Purpose** :  This branch takes the functionality of 1.0.3 and adds dynamic element creation for the best pokemon.

to run:

**Backend (Flask)** — from the `pokemondecider/backend` folder:

1. Activate the Python virtual environment:
   * macOS / Linux: `source venv/bin/activate`
   * Windows (PowerShell): `venv\Scripts\Activate.ps1`
   * Windows (cmd): `venv\Scripts\activate.bat`

   > If the `venv` folder does not exist yet, create it first with `python3 -m venv venv`, then activate it (above) and install the dependencies with `pip install -r requirements.txt`.
2. With the env active, start the backend. Either:
   * from `pokemondecider/backend`: `flask run --debug`, or
   * from `pokemondecider/frontend`: `npm run start-backend`

**Frontend (React)** — from the `pokemondecider/frontend` folder:

1. Install dependencies (first time only): `npm install`
2. Start the dev server: `npm start` (runs on port 3001)

When you're finished, run `deactivate` to exit the virtual environment.

### User Interface
<img src="UI.png"
     alt="Example of UI"
     style="float: left; margin-right: 10px;" />

<p>&nbsp;</p>

##### Tips: 
* Use the Random button first then change the pokemon accordingly so that the backend gets all the data in one packet instead of individually.
* If the submit button turns green then turns back to red without displaying the pokemon, then there was a error. Just press random again and then try again.
