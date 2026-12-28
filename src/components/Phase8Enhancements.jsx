import {useMemo,useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight,Check,Copy,Instagram,Linkedin,Twitter} from 'lucide-react'
import {buildCampaignUrl,emitMarketingEvent,MARKETING_EVENTS} from '../lib/marketingMeasurement.js'
