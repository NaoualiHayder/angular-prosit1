import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAmis } from './list-amis';

describe('ListAmis', () => {
  let component: ListAmis;
  let fixture: ComponentFixture<ListAmis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAmis],
    }).compileComponents();

    fixture = TestBed.createComponent(ListAmis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
