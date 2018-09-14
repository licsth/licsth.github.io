#Pi2 zu Arduino2
import serial
import time
import datetime

ser=serial.Serial("/dev/ttyUSB0",115200)  #change ACM number as found from ls /dev/tty/ACM*
ser.baudrate=115200

datei = open("/home/pi/arduino2.csv", "w")
datei.write("Uhrzeit;GPS;Temperature;Humidity;Pressure\n")
datei.flush()

while True:
	read_ser = ser.readline().decode("utf-8")
	datei.write(datetime.datetime.now().strftime("%y-%m-%d %H:%M:%S")+";"+read_ser+"\n")
	datei.flush()

datei.close()
