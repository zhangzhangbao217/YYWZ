interface  Window {
  _AMapSecurityConfig:{
  securityJsCODE:string
}
}

type QCtype ={
  Login:{
    check():boolean
    getMe(cb:(openId:string) => void):void
  }
}

declare const QC:QCtype;
