import { Component, inject, OnInit } from '@angular/core';
import { SubjectService } from '../../../core/service/subjects/subject.service';

@Component({
  selector: 'app-subjects',
  imports: [],
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.scss'
})
export class SubjectsComponent implements OnInit {

  subjectService = inject(SubjectService);

  ngOnInit() {
    this.subjectService.logic();
  }

}
