curl https://raw.githubusercontent.com/licsth/licsth.github.io/master/pi2.py -o "/home/pi/pi2.py"
touch /home/pi/arduino2.csv
sudo echo "python3 /home/pi/pi2.py" >> /etc/rc.local
