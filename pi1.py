#Pi1 zu Arduino1
import serial
import time
import datetime
from picamera import PiCamera
from subprocess import call
import RPi.GPIO as GPIO

ser=serial.Serial("/dev/ttyUSB0",115200)  #change ACM number as found from ls /dev/tty/ACM*
ser.baudrate=115200

#Kamera
folder = '/home/pi/'
camera = PiCamera()
#ISO runter --> dunkle bilder
camera.iso = 200

#Arduino-Speicherung
datei = open("/home/pi/arduino1.csv", "w")
datei.write("Uhrzeit;SEN-00007 (V);CO2 (ppm);NOx;Time;ax;ay;az;gx;gy;gz;mx;my;mz\n")
datei.flush()

while True:
	read_ser = ser.readline().decode("utf-8")
	co2_1 = read_ser[read_ser.index("SEN-00007: ")+12:read_ser.index("V")-1]
	co2_2 = read_ser[read_ser.index("CO2: ")+5:read_ser.index("ppm")-1]
	nox = read_ser[read_ser.index("NOx: ")+5:read_ser.index("nox")-1]
	t = read_ser[read_ser.index("Time: ")+6:read_ser.index("ms")-1]
	gyro = read_ser[read_ser.index("GyroData: ")+10:]

    #Kamera
    gyroData[] = gyro.split(";")
    #Bedingung: Beschleunigung in z-Richtung
    if(int(gyroData[2]) > 2){
        # Grab the current time
        currentTime = datetime.now()
        # Creat file name for our picture
        picTime = currentTime.strftime("%d.%m.%Y-%H:%M: %S")
        completeFilePath = folder + picTime + '.jpg'
        # Save picture with the Date as name
        for filename in camera.capture_continuous(folder + 'picTime.jpg'):
            # print('Captured %s' % filename)
            sleep(0.3)
    }

	datei.write(datetime.datetime.now().strftime("%y-%m-%d %H:%M:%S")+";"+co2_1+";"+co2_2+";"+nox+";"+t+";"+gyro+"\n")
	datei.flush()

datei.close()
