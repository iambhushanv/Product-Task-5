import { Component, OnInit } from '@angular/core';
import { ProdService } from '../../services/prod.service';
import { Iprod } from '../../models/prod';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-prod-card',
  templateUrl: './prod-card.component.html',
  styleUrls: ['./prod-card.component.scss']
})
export class ProdCardComponent implements OnInit {
  getProdArr !: Array<Iprod>
  constructor(
    private _prodService: ProdService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this.fetchProd()
  }

  fetchProd() {
    this._prodService.fetchProd()
      .subscribe({
        next: res => {
          this.getProdArr = res
        },
        error: err => {
          console.log(err);

        }
      })
  }

  onUpdate(obj: Iprod, status: "InProgress" | "Dispatched" | "Delivered") {

    let updatedProd: Iprod = {
      pName: obj.pName,
      pInfo: obj.pInfo,
      pId: obj.pId,
      pStatus: status
    }
    this._prodService.onUpdate(updatedProd)
    .subscribe({
      next : res => {
        this._snackBar.openSnackBar(res.msg)
      },
      error : err => {
        this._snackBar.openSnackBar(err.msg)

      }
    })

  }

  trackByFun(index: number, prod: Iprod){
    return prod.pId
  }

}
