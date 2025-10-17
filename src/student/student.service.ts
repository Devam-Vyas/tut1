import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students=[
        {id:1,name:"devam",age:24},
        {id:2,name:"jaideep",age:21},
        {id:3,name:"jainet",age:22},
    ];
    getAllStudent()
    {
        return this.students;
    }
     getStudentById(id:number)
    {
        const student=this.students.find((s=>s.id===id));
        if(!student) throw new NotFoundException('student not found');
        return student;

    }
    //Post
    createStudent(data:{name:string;age:number}){

    }
}
