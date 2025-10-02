#!/bin/bash

if [[ ! -d certs ]]
then
    mkdir certs
    cd certs/
    if [[ ! -f localhost.pfx ]]
    then
        dotnet dev-certs https -v -ep localhost.pfx -p 6dcf11c7-17a5-475b-9984-e73901a109be -t
    fi
    cd ../
fi

docker-compose up -d
