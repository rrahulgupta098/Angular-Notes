import { Component, NgModule, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('notes');
  isNewuser:boolean=true;
  userObj:User=new User();
  
  userList:User[]=[];
ngOnInit(): void {
  
  const localData = localStorage.getItem('angular19');
  if(localData!=null){
    this.userList=JSON.parse(localData)
  }
}
  changeViiew(){
    this.isNewuser=!this.isNewuser;
  }

onEdit(data:User){
this.userObj=data;
this.changeViiew();
}

onUpdate(){
const record = this.userList.find(m=>m.userId==this.userObj.userId);
if(record!=undefined){
record.city=this.userObj.city;
record.fName=this.userObj.fName;
record.lName=this.userObj.lName;
record.state=this.userObj.state;
record.userId=this.userObj.userId;
record.zipcode=this.userObj.zipcode;
}
localStorage.setItem('angular19',JSON.stringify(this.userList))
this.changeViiew();
}
  onDelete(userId:number){
  const isDelete = confirm("are you sure want to delete");
  if(isDelete){
    const index=this.userList.findIndex(m=>m.userId==userId);
    this.userList.splice(index,1)
    localStorage.setItem('angular19',JSON.stringify(this.userList))
  }
}
 onSave(){
    this.userObj.userId=this.userList.length+1;
       
      this.userList.push(this.userObj);
    
    this.userObj = new User();  
    localStorage.setItem('angular19',JSON.stringify(this.userList))
    this.changeViiew();
  

  // console.log('Before save:', this.userList);

  // // copy object (MOST IMPORTANT LINE)
  // this.userList.push({ ...this.userObj });

  // localStorage.setItem('angular19', JSON.stringify(this.userList));

  // console.log('After save:', JSON.parse(localStorage.getItem('angular19')!));

  // // reset
  // this.userObj = new User();
  }

// onSubmit(form: any) {
//   if (form.valid) {
//     console.log('Form Data:', form.value);

//   }
//}
}

class User{
  userId:number;
  fName:string;
  lName:string;
  uName:string;
  city:string;
  state:string;
  zipcode:string;
  isAgree:boolean;

  constructor(){
    this.userId=0;
    this.fName="";
    this.lName="";
    this.uName="";
    this.city="";
    this.state="";
    this.zipcode="";
    this.isAgree=false;
  }

}

