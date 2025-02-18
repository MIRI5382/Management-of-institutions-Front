import { ComponentFixture, TestBed } from '@angular/core/testing';

import { showStudentsTableComponent } from './showStudentsTable.component';

describe('CrclComponent', () => {
  let component: showStudentsTableComponent;
  let fixture: ComponentFixture<showStudentsTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [showStudentsTableComponent]
    });
    fixture = TestBed.createComponent(showStudentsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
