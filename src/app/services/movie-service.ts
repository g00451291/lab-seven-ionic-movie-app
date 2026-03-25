// Import Injectable so this service can be used across the app
import { Injectable } from '@angular/core';

// Import HttpClient to make API requests
import { HttpClient } from '@angular/common/http';

// Import Observable (used for async data)
import { Observable } from 'rxjs';

// This makes the service available everywhere in the app
@Injectable({
  providedIn: 'root',
})
export class MovieService {

  // Inject HttpClient so we can call APIs
  constructor(private httpClient:HttpClient){}

  // Function to get movie data from API
  GetMovieData():Observable<any>{

    // Send GET request to OMDB API
    // 's' means search keyword (here it's "war")
    return this.httpClient.get(
      'https://www.omdbapi.com/?apikey=2ee2ed84&s=%27war%27'
    );
  }
}