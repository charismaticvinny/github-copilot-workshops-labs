# 
import calendar


START_YEAR = 2027
END_YEAR = 2040


for year in range(START_YEAR, END_YEAR + 1):
    print(calendar.calendar(year, m=3))