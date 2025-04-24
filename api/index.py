import csv
from fastapi import FastAPI, HTTPException, Path
from functools import lru_cache
from subprocess import Popen, PIPE
from dotenv import load_dotenv
import os
from erc7730.generate.generate import generate_descriptor
from erc7730.model.input.descriptor import InputERC7730Descriptor
import os
import traceback
from fastapi.encoders import jsonable_encoder
import pandas as pd

import json

from fastapi.responses import JSONResponse
from pydantic import BaseModel


def load_env():
    etherscan_api_key = os.getenv("ETHERSCAN_API_KEY")
    env = os.environ.copy()
    env["ETHERSCAN_API_KEY"] = etherscan_api_key
    env["XDG_CACHE_HOME"] = '/tmp'
    load_dotenv()

app = FastAPI(docs_url="/api/py/docs", openapi_url="/api/py/openapi.json")

class Message(BaseModel):
    message: str

class Props(BaseModel):
    abi: str | None = None
    address: str | None = None
    chain_id: int | None = None

@app.post("/api/py/generateERC7730", response_model=InputERC7730Descriptor, responses={400: {"model": Message}})
def run_erc7730(params: Props):
    """Generate the 'erc7730' based on an ABI."""
    try:
        load_env()
        result = None

        # we only manage ethereum mainnet
        chain_id = params.chain_id or 1
        
        if (params.abi):
            result = generate_descriptor(
                chain_id=chain_id,
                contract_address='0xdeadbeef00000000000000000000000000000000', # because it's mandatory mock address see with laurent
                abi=params.abi
            )
       
        if (params.address):
            result = generate_descriptor(
                chain_id=chain_id,
                contract_address=params.address
            )
            
        if result is None:
            return JSONResponse(status_code=404, content={"message": "No ABI or address provided"})
        
        return result

    except Exception as e:
        print('error', e)
        error_message = str(e)
        return JSONResponse(status_code=404, content={"message": error_message})
    
CSV_PATH = '../database/final-csv.csv'


@lru_cache(maxsize=1)
def read_contract_addresses():
    path = os.path.join(os.path.dirname(__file__), CSV_PATH)
    try:
        addresses = []
        with open(path, 'r') as file:
            csv_reader = csv.DictReader(file)
            for row in csv_reader:
                addresses.append(row['TARGET_CONTRACT_ADDRESS'])
        return addresses
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="CSV file not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading CSV file: {str(e)}")



@app.get("/api/py/getTargetContractAddress")
def get_target_contract_addresses():
    """
    Reads the CSV file and returns the TARGET_CONTRACT_ADDRESS column as a list
    
    Returns:
        JSON: {
            "status": "success",
            "data": {
                "addresses": List[str]
            }
        }
    load_env()
    """
    try:
        load_env()
        addresses = read_contract_addresses()
        return JSONResponse(
            status_code=200,
            content={
                "addresses": addresses
            }
        )
    except HTTPException as e:
        return JSONResponse(
            status_code=e.status_code,
            content={
                "status": "error",
                "message": e.detail
            }
        )
    

@app.get("/api/py/getTargetContractAddress/{address}")
def get_target_contract_address(address: str):
    load_env()
    path = os.path.join(os.path.dirname(__file__), CSV_PATH)
    try:
        information = []
        with open(path, 'r') as file:
            csv_reader = csv.DictReader(file)
            for row in csv_reader:
                if row['TARGET_CONTRACT_ADDRESS'] == address:
                    information.append(row)
        return JSONResponse(
            status_code=200,
            content={
                "data": information
            }
        )
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="CSV file not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading CSV file: {str(e)}")
