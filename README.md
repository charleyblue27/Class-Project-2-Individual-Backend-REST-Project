# Class-Project-2-Individual-Backend-REST-Project

Charley Madlock

Github repository link: https://charleyblue27.github.io/Class-Project-2-Individual-Backend-REST-Project/

https://github.com/charleyblue27/Class-Project-2-Individual-Backend-REST-Project/blob/main/app.js

Project Title: Movie Finder

Brief Description: You are able to add a movie to the database and see what you have added. If the movie is not in there, you are able to create a movie and add it. You can also delete movies from the database. You can search for any movie, if it is in there, then it will come up. 

Technologies Used: I used Chat GPT to make the frontend since that is not the main part of this project. I told it to make a simple html and css for a movie finder.  

Database Used: I used sqlite in vs code for the database. 

Database Structure / Main Data Model: I have a route, model, and controller in my project. The route connects to the controller, the controller connects to the model, and the model connects to the database. 

API Endpoints: The endpoints of the project are the user requests to either search, add, or delete a movie. That request gets sent to the Method where it searches the database for whatever the user requested. Then it brings either what they wanted back to them, or it sends an error that says it is not found or they're missing a field. 

Instructions for Running the Project: Download the code to your computer so that it is on a local host. I do not know how to not make it on a local host. Then install express and install npm so that you get the node_modules and express works. When you want to run your server, type into the terminal npm run dev. The three sections I included were title, director, and year, so that is what you put into the body when you are posting a movie. It should look like: 

{
  "title": "The Little Mermaid",
  "director": "Ron Clements", 
  "year": 1983
}

How to Test the API: Type in a search, post, delete, and get into Thunder client to see it work. You can also look in your database to see it add and delete from there. 

Challenges: A challenge was getting the controller integrated into my code because there were multiple parts that I mistyped or forgot to add. 

Future Improvements: Future improvements would be to add a better website front so that it looks more like an actual website. 

Method	Endpoint	        Description
GET	    /api/movies       Get all movies
GET	    /api/movies/:id	  Get one movie
POST	  /api/movies	      Create a movie
PATCH	  /api/movies/:id	  Update a movie
DELETE	/api/movies/:id	  Delete a movie
