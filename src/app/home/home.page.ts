import { Component } from '@angular/core';
// Import Ionic UI components
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle} from '@ionic/angular/standalone';
import { MovieService } from '../services/movie-service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {
  // Array to store movie data
  movies:any[]=[];
  // Inject MovieService so we can use it
  constructor(private service:MovieService) {
    
  }
  // This lifecycle method runs every time the page is about to appear
  ionViewWillEnter(){
     // Call service to get movie data (returns observable)
    this.service.GetMovieData().subscribe(
      (data)=>{
        this.movies = data.Search;
        console.log(this.movies);
      }
    );
  }
}
