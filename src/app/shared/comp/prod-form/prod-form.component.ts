import { Component, OnInit, ViewChild } from '@angular/core';
import { Iprod } from '../../models/prod';
import { NgForm } from '@angular/forms';
import { ProdService } from '../../services/prod.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-prod-form',
  templateUrl: './prod-form.component.html',
  styleUrls: ['./prod-form.component.scss']
})
export class ProdFormComponent implements OnInit {

  @ViewChild('prodForm') prodForm !: NgForm
  constructor(
    private _prodService : ProdService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onAdd(){
    if(this.prodForm.valid){
      let newProd : Iprod = {...this.prodForm.value, pId : Date.now().toString(), pStatus: 'InProgress'}

      this._prodService.onAdd(newProd)
      .subscribe({
        next: res => {
          this._snackBar.openSnackBar(res.msg)
          this.prodForm.reset()
        },
        error : err => {
          this._snackBar.openSnackBar(err.msg)

        }
      })

    }
  }

}
