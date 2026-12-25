"""Which animal is being made. PET=cat|shiba|corgi|spaniel. All are modelled at cat scale; 'scale' is how big they are drawn."""
import os
PET=os.environ.get('PET','cat')
C=dict(cat=dict(dog=False,scale=1.0,U=.0530,dy=0,ears='cat',tail='cat'),
 shiba=dict(dog=True,scale=1.62,U=.0500,dy=0,ears='up',tail='curl'),
 corgi=dict(dog=True,scale=1.55,U=.0510,dy=.062,ears='big',tail='nub'),
 spaniel=dict(dog=True,scale=1.60,U=.0480,dy=0,ears='flop',tail='flag'))[PET]
DOG=C['dog']; DY=C['dy']; TAIL=C['tail']; EARS=C['ears']
