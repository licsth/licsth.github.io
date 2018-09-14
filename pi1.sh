curl https://raw.githubusercontent.com/licsth/licsth.github.io/master/pi1.py -o "/home/pi/pi1.py"
touch /home/pi/arduino1.csv
sudo echo "python3 /home/pi/pi1.py" >> /etc/rc.local
