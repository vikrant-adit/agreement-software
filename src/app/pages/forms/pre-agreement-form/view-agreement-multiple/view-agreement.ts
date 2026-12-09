import { Component, OnInit,  ElementRef, AfterViewInit, QueryList, ViewChildren, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import {  ReactiveFormsModule,  FormsModule,  FormGroup,  FormBuilder, FormArray,} from '@angular/forms';

declare var google: any;

@Component({
    selector: 'app-practice-form',
    templateUrl: './view.html',
    styleUrls: ['./view.scss'],
    imports: [
        MatButtonModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatTabsModule,
        MatDividerModule,
        MatTooltipModule,
        ReactiveFormsModule,
        FormsModule,
    ]
})
export class PracticeFormComponent implements OnInit, AfterViewInit, OnDestroy {
  practiceData!: FormGroup;
  
  @ViewChildren('practiceNameInput') practiceNameInputs!: QueryList<ElementRef>;
  
  private autocompleteInstances: any[] = [];
  private currentPlaceId: string = '';
  private gmbName: string = '';
  private gmbAddress: string = '';
  private gmbRating: number = 0;
  private gmbReviews: number = 0;
  private gmbWebsite: string = '';
  private viewChildrenSubscription?: Subscription;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initializeForm();
  }

  ngAfterViewInit() {
    // Wait for the view to be fully rendered and ViewChildren to be populated
    setTimeout(() => {
      this.initializeAllAutocomplete();
    }, 100);
    
    // Also listen for changes in the QueryList
    this.viewChildrenSubscription = this.practiceNameInputs.changes.subscribe(() => {
      setTimeout(() => {
        this.initializeAllAutocomplete();
      }, 100);
    });
  }

  ngOnDestroy() {
    // Clean up autocomplete instances
    this.autocompleteInstances.forEach(instance => {
      if (instance) {
        google.maps.event.clearInstanceListeners(instance);
      }
    });
    
    // Clean up subscription
    if (this.viewChildrenSubscription) {
      this.viewChildrenSubscription.unsubscribe();
    }
  }

  private initializeForm() {
    this.practiceData = this.fb.group({
      locations: this.fb.array([
        this.createLocationFormGroup()
      ])
    });
  }

  private createLocationFormGroup(): FormGroup {
    return this.fb.group({
      practice_name: [''],
      website_url: [''],
      practice_phone: [''],
      practice_city: [''],
      location_name: [''],
      practice_state: [''],
      practice_address1: [''],
      practice_address2: [''],
      practice_zip: [''],
      practice_country: [''],
      current_place_id: [''],
      gmb_name: [''],
      gmb_rating: [''],
      gmb_reviews: [''],
      gmb_address: [''],
      searchLocation_lat: [''],
      searchLocation_lng: ['']
    });
  }

  get locations(): FormArray {
    return this.practiceData.get('locations') as FormArray;
  }

  private initializeAllAutocomplete() {
    // Check if practiceNameInputs is available and has elements
    if (!this.practiceNameInputs || this.practiceNameInputs.length === 0) {
      console.warn('No practice name inputs found');
      return;
    }

    // Initialize autocomplete for all existing practice name inputs
    this.practiceNameInputs.forEach((inputRef, index) => {
      // Only initialize if not already initialized
      if (!this.autocompleteInstances[index]) {
        this.initAutocompleteForInput(inputRef, index);
      }
    });
  }

  private initAutocompleteForInput(inputRef: ElementRef, index: number) {
    if (!inputRef || !inputRef.nativeElement) {
      console.error('Input element not found for index:', index);
      return;
    }

    const input = inputRef.nativeElement;
    
    // Check if input is actually an HTMLInputElement
    if (!(input instanceof HTMLInputElement)) {
      console.error('Element is not an HTMLInputElement:', input);
      return;
    }

    // Check if Google Maps API is loaded
    if (typeof google === 'undefined' || !google.maps || !google.maps.places) {
      console.error('Google Maps API not loaded');
      return;
    }

    try {
      const autocomplete = new google.maps.places.Autocomplete(input);
      
      // Set component restrictions to US and Canada
      autocomplete.setComponentRestrictions({'country': ['us', 'ca']});
      
      // Store the autocomplete instance
      this.autocompleteInstances[index] = autocomplete;
      
      // Add listener for place changed event
      autocomplete.addListener('place_changed', () => {
        this.handlePlaceChanged(index, autocomplete);
      });
    } catch (error) {
      console.error('Error initializing autocomplete:', error);
    }
  }

  private handlePlaceChanged(index: number, autocomplete: any) {
    const place = autocomplete.getPlace();
    
    if (!place || !place.place_id) {
      return;
    }

    // Get the specific location form group
    const locationFormGroup = this.locations.at(index) as FormGroup;
    this.updateLocationFormGroup(locationFormGroup, place);
  }

  // Method to initialize autocomplete for a specific location index
  initAutocompleteForLocation(index: number, inputElement: ElementRef) {
    // This will be called when a new location is added
    setTimeout(() => {
      this.initAutocompleteForInput(inputElement, index);
    }, 100);
  }

  // Helper method to add a new location
  addLocation() {
    this.locations.push(this.createLocationFormGroup());
    
    // The ViewChildren changes subscription will handle the autocomplete initialization
    // No need to manually initialize here
  }

  // Helper method to remove a location
  removeLocation(index: number) {
    // Clean up the autocomplete instance
    if (this.autocompleteInstances[index]) {
      google.maps.event.clearInstanceListeners(this.autocompleteInstances[index]);
      delete this.autocompleteInstances[index];
    }
    
    this.locations.removeAt(index);
    
    // Re-index the remaining autocomplete instances
    const newInstances: any[] = [];
    this.autocompleteInstances.forEach((instance, i) => {
      if (i < index) {
        newInstances[i] = instance;
      } else if (i > index) {
        newInstances[i - 1] = instance;
      }
    });
    this.autocompleteInstances = newInstances;
  }

  private updateLocationFormGroup(locationFormGroup: FormGroup, place: any) {
    // Extract place information
    const placeId = place.place_id;
    const name = place.name || '';
    const address = place.formatted_address || '';
    const rating = place.rating || 0;
    const reviews = place.user_ratings_total || 0;
    let website = place.website || '';
    
    // Clean website URL
    if (website !== '') {
      const queryIndex = website.indexOf('?');
      if (queryIndex !== -1) {
        website = website.substring(0, queryIndex);
      }
    }
    
    // Update basic fields
    locationFormGroup.patchValue({
      practice_name: name,
      website_url: website,
      practice_phone: place.formatted_phone_number || ''
    });
    
    // Parse address components
    let address1 = '';
    
    if (place.address_components) {
      for (const component of place.address_components) {
        const addressType = component.types[0];
        
        switch (addressType) {
          case 'locality':
            const city = component.long_name;
            locationFormGroup.patchValue({
              practice_city: city,
              location_name: city
            });
            break;
            
          case 'administrative_area_level_1':
            locationFormGroup.patchValue({
              practice_state: component.long_name
            });
            break;
            
          case 'street_number':
            address1 += component.long_name;
            break;
            
          case 'route':
            address1 = address1 + ' ' + component.long_name;
            break;
            
          case 'subpremise':
            locationFormGroup.patchValue({
              practice_address2: component.long_name
            });
            break;
            
          case 'postal_code':
            locationFormGroup.patchValue({
              practice_zip: component.short_name
            });
            break;
            
          case 'country':
            locationFormGroup.patchValue({
              practice_country: component.short_name
            });
            break;
        }
      }
    }
    
    // Set the constructed address
    locationFormGroup.patchValue({
      practice_address1: address1.trim()
    });
    
    // Get coordinates
    if (place.geometry && place.geometry.location) {
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      
      locationFormGroup.patchValue({
        searchLocation_lat: lat,
        searchLocation_lng: lng
      });
    }
    
    // Set Google My Business data
    locationFormGroup.patchValue({
      current_place_id: placeId,
      gmb_name: name,
      gmb_rating: rating,
      gmb_reviews: reviews,
      gmb_address: address
    });
  }
}