import BrazoRobot from './Piezas/BrazoRobot';
//import * as THREE from 'three';

function RobotGigante(){

    const Brazo=BrazoRobot(2.5);
    
    return Brazo;
}

export default RobotGigante;