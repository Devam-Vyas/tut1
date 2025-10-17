import { Controller, Get } from '@nestjs/common';
import { get } from 'http';

@Controller('user')//decorator ye nest js ko bataraha ki ye jo class bani hui use controller ki tarah treet karte hai 
export class UserController {
    @Get()
    getuser(){
        return 'hello guys';
    }
}
