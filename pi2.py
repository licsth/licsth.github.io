#Pi2 zu Arduino2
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
datei = open("/home/pi/arduino2.csv", "w")
datei.write("Uhrzeit;GPS;Temperature;Humidity;Pressure\n")
datei.flush()

while True:
	read_ser = ser.readline().decode("utf-8")
	datei.write(datetime.datetime.now().strftime("%y-%m-%d %H:%M:%S")+";"+read_ser+"\n")
	datei.flush()

	#Kamera mit Bedingung Höhe größer als 200
	gpsData[] = read_ser.split(";")[1].split(",")
	if(int(gpsData[2]) > 200)
	# Grab the current time
		currentTime = datetime.now()
		# Creat file name for our picture
		picTime = currentTime.strftime("%d.%m.%Y-%H:%M: %S")
		completeFilePath = folder + picTime + '.jpg'

		# Save picture with the Date as name
		for filename in camera.capture_continuous(folder + 'picTime.jpg'):
			# print('Captured %s' % filename)
			sleep(0.05) #wait 50 ms

datei.close()
